import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { basename, extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Serenity AI host half: workspace file browser routes + terminal PTY bridge
// on the DSH web server, both path-fenced to the registered workspace roots
// (plus the host cwd). Consumed by ./client.js over same-origin fetch/WebSocket.

const NAME = "serenity-host";
const inject = ["webServer", "workspaceRegistry"];

// ---- workspace file browser ------------------------------------------------
const MAX_ENTRIES = 2000;
const PREVIEW_MAX_BYTES = 512 * 1024;
const RAW_MAX_BYTES = 32 * 1024 * 1024;
const SNIFF_BYTES = 8192;
const IMAGE_TYPES = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".gif": "image/gif",
	".webp": "image/webp",
	".bmp": "image/bmp",
	".ico": "image/x-icon",
	".avif": "image/avif",
	".svg": "image/svg+xml"
};
const JSON_HEAD = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };

// ---- terminal ---------------------------------------------------------------
const ASSETS_DIR = fileURLToPath(new URL("./assets/", import.meta.url));
const ASSET_NAMES = new Set(["xterm.js", "xterm.css", "xterm-addon-fit.js"]);
const MIME = {
	".js": "text/javascript; charset=utf-8",
	".css": "text/css; charset=utf-8"
};

function httpError(status, code, message) {
	const error = new Error(message);
	error.status = status;
	error.code = code;
	return error;
}

// ---- path fence -------------------------------------------------------------
function isUnder(child, root) {
	return child === root || child.startsWith(root + sep);
}
async function realpathOf(path) {
	const { realpath } = await import("node:fs/promises");
	return realpath(path);
}
/** Registered workspace roots (realpathed) plus the host cwd fallback. */
async function allowedRoots(ctx) {
	const roots = [];
	try {
		for (const entity of ctx.workspaceRegistry.list()) {
			try {
				roots.push(await realpathOf(entity.path));
			} catch {
				/* unreadable workspace path: skip */
			}
		}
	} catch {
		/* registry unavailable: fall through to the cwd root */
	}
	try {
		roots.push(await realpathOf(process.cwd()));
	} catch {
		/* ignore */
	}
	return roots;
}
/** Resolve + realpath + fence a requested path against the workspace roots. */
async function guardPath(ctx, rawPath) {
	if (typeof rawPath !== "string" || rawPath.length === 0 || !rawPath.startsWith("/")) {
		throw httpError(400, "bad-path", "path must be an absolute host path");
	}
	let real;
	try {
		real = await realpathOf(rawPath);
	} catch {
		throw httpError(404, "not-found", "path does not exist");
	}
	const roots = await allowedRoots(ctx);
	if (!roots.some((root) => isUnder(real, root))) {
		throw httpError(403, "outside-workspace", "path is outside the workspace roots");
	}
	return real;
}

// ---- workspace file browser endpoints --------------------------------------
async function listLevel(path) {
	const { readdir, stat } = await import("node:fs/promises");
	const dirents = await readdir(path, { withFileTypes: true });
	const rows = [];
	let truncated = false;
	for (const dirent of dirents) {
		if (rows.length >= MAX_ENTRIES) {
			truncated = true;
			break;
		}
		let kind;
		if (dirent.isDirectory()) kind = "dir";
		else if (dirent.isFile()) kind = "file";
		else if (dirent.isSymbolicLink()) {
			try {
				kind = (await stat(join(path, dirent.name))).isDirectory() ? "dir" : "file";
			} catch {
				kind = "file";
			}
		} else kind = "file";
		rows.push({ name: dirent.name, path: join(path, dirent.name), kind, size: 0, mtimeMs: 0, hidden: dirent.name.startsWith(".") });
	}
	if (rows.length > 0) {
		const stats = await Promise.all(rows.map((row) => stat(row.path).catch(() => null)));
		for (let index = 0; index < rows.length; index++) {
			const info = stats[index];
			if (info === null) continue;
			rows[index].size = info.size;
			rows[index].mtimeMs = info.mtimeMs;
		}
	}
	return { path, parent: join(path, ".."), entries: rows, truncated };
}
async function readBounded(file, size, position = 0) {
	const { open } = await import("node:fs/promises");
	const handle = await open(file, "r");
	try {
		const buffer = Buffer.alloc(size);
		const { bytesRead } = await handle.read(buffer, 0, size, position);
		return bytesRead === size ? buffer : buffer.subarray(0, bytesRead);
	} finally {
		await handle.close();
	}
}
async function previewContent(path) {
	const { stat } = await import("node:fs/promises");
	const info = await stat(path);
	const ext = extname(path).toLowerCase();
	const imageType = IMAGE_TYPES[ext];
	if (imageType !== void 0) {
		return { kind: "image", path, name: basename(path), size: info.size, contentType: imageType };
	}
	const base = { path, name: basename(path), size: info.size };
	const head = await readBounded(path, Math.min(info.size, SNIFF_BYTES));
	if (head.includes(0)) return { ...base, kind: "binary" };
	if (info.size <= SNIFF_BYTES) {
		return { ...base, kind: "text", content: head.toString("utf8"), truncated: false };
	}
	const readSize = Math.min(info.size, PREVIEW_MAX_BYTES);
	const buffer = await readBounded(path, readSize);
	if (buffer.includes(0)) return { ...base, kind: "binary" };
	return { ...base, kind: "text", content: buffer.toString("utf8"), truncated: info.size > readSize };
}
async function rawBytes(path) {
	const { stat, open } = await import("node:fs/promises");
	const info = await stat(path);
	if (info.size > RAW_MAX_BYTES) throw new Error("file exceeds the raw byte cap");
	const ext = extname(path).toLowerCase();
	const handle = await open(path, "r");
	try {
		const buffer = Buffer.alloc(info.size);
		await handle.read(buffer, 0, info.size, 0);
		return { buffer, contentType: IMAGE_TYPES[ext] ?? "application/octet-stream" };
	} finally {
		await handle.close();
	}
}
function sendJson(res, status, payload) {
	res.writeHead(status, JSON_HEAD);
	res.end(JSON.stringify(payload));
}

function apply(ctx) {
	// ws / node-pty resolve against the DSH install module graph (the profile
	// node_modules chain anchored at ctx.baseUrl) — this repo may live outside it.
	const anchor = typeof ctx.baseUrl === "string" && ctx.baseUrl !== "" ? ctx.baseUrl : process.cwd();
	const require = createRequire(join(anchor, "anchor.js"));
	const { WebSocketServer } = require("ws");
	const pty = require("node-pty");

	// ---- workspace file browser routes (list / content / raw) ----
	ctx.effect(() => ctx.webServer.register({
		kind: "prefix",
		path: "/local/workspace-files",
		handler: async (req, res) => {
			if (req.method !== "GET") {
				res.writeHead(405);
				res.end();
				return;
			}
			try {
				const url = new URL(req.url ?? "/", "http://x");
				const op = url.pathname.slice("/local/workspace-files/".length);
				const rawPath = url.searchParams.get("path") ?? "";
				if (op === "list") {
					sendJson(res, 200, await listLevel(await guardPath(ctx, rawPath)));
					return;
				}
				if (op === "content") {
					sendJson(res, 200, await previewContent(await guardPath(ctx, rawPath)));
					return;
				}
				if (op === "raw") {
					const { buffer, contentType } = await rawBytes(await guardPath(ctx, rawPath));
					res.writeHead(200, { "content-type": contentType, "cache-control": "no-store" });
					res.end(buffer);
					return;
				}
				sendJson(res, 400, { error: { code: "bad-op", message: "unknown operation" } });
			} catch (error) {
				const status = error instanceof Error && typeof error.status === "number" ? error.status : 500;
				const code = error instanceof Error && typeof error.code === "string" ? error.code : "internal";
				sendJson(res, status, { error: { code, message: error instanceof Error ? error.message : String(error) } });
			}
		}
	}), "serenity-host: workspace-files routes");

	// ---- xterm static assets ----
	ctx.effect(() => ctx.webServer.register({
		kind: "prefix",
		path: "/local/terminal/xterm",
		handler: async (req, res) => {
			if (req.method !== "GET" && req.method !== "HEAD") {
				res.writeHead(405);
				res.end();
				return;
			}
			const name = new URL(req.url ?? "/", "http://x").pathname.split("/").pop() ?? "";
			if (!ASSET_NAMES.has(name)) {
				res.writeHead(404);
				res.end();
				return;
			}
			try {
				const body = await readFile(ASSETS_DIR + name);
				res.writeHead(200, {
					"content-type": MIME[extname(name)] ?? "application/octet-stream",
					"cache-control": "public, max-age=3600"
				});
				res.end(body);
			} catch {
				res.writeHead(404);
				res.end();
			}
		}
	}), "serenity-host: xterm assets");

	// ---- terminal WebSocket PTY bridge ----
	const wss = new WebSocketServer({ noServer: true });
	ctx.effect(() => () => {
		for (const client of wss.clients) {
			try {
				client.close();
			} catch {}
		}
		try {
			wss.close();
		} catch {}
	}, "serenity-host: ws teardown");
	const upgradeHandler = (req, socket, head) => {
		wss.handleUpgrade(req, socket, head, (ws) => {
			const url = new URL(req.url ?? "/", "http://x");
			const cwdRaw = url.searchParams.get("cwd") ?? "";
			const cols = Math.max(2, Number.parseInt(url.searchParams.get("cols") ?? "80", 10) || 80);
			const rows = Math.max(2, Number.parseInt(url.searchParams.get("rows") ?? "24", 10) || 24);
			guardPath(ctx, cwdRaw).then((cwd) => {
				const shell = process.env.SHELL || "/bin/zsh";
				const term = pty.spawn(shell, [], {
					name: "xterm-256color",
					cols,
					rows,
					cwd,
					env: { ...process.env, TERM: "xterm-256color" }
				});
				term.onData((data) => {
					if (ws.readyState === ws.OPEN) ws.send(data);
				});
				term.onExit(() => {
					try {
						ws.close();
					} catch {}
				});
				ws.on("message", (data) => {
					let message;
					try {
						message = JSON.parse(data.toString());
					} catch {
						return;
					}
					if (message.type === "input" && typeof message.data === "string") {
						try {
							term.write(message.data);
						} catch {}
					} else if (message.type === "resize" && Number.isFinite(message.cols) && Number.isFinite(message.rows)) {
						try {
							term.resize(Math.max(2, message.cols | 0), Math.max(2, message.rows | 0));
						} catch {}
					}
				});
				ws.on("close", () => {
					try {
						term.kill();
					} catch {}
				});
				ws.on("error", () => {
					try {
						term.kill();
					} catch {}
				});
			}).catch((error) => {
				const message = error instanceof Error ? error.message : String(error);
				if (ws.readyState === ws.OPEN) {
					ws.send("\r\n[terminal] " + message + "\r\n");
					ws.close();
				}
			});
		});
	};
	ctx.effect(() => ctx.webServer.registerUpgrade({ path: "/local/terminal/pty", handler: upgradeHandler }), "serenity-host: pty bridge");
}

export { NAME as name, apply, inject };
