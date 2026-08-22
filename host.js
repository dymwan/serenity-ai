import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { basename, extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url"; // Windows: ctx.baseUrl arrives as a file:// URL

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
/** True for POSIX ("/x"), Windows drive ("C:\x" / "C:/x"), and UNC ("\\srv\share") absolute paths. */
function isAbsoluteHostPath(path) {
	return path.startsWith("/") || /^[A-Za-z]:[\\/]/.test(path) || path.startsWith("\\\\");
}
function isUnder(child, root) {
	// Windows paths are case-insensitive: compare folded so a realpathed child
	// always matches its realpathed root regardless of casing on disk.
	const a = process.platform === "win32" ? child.toLowerCase() : child;
	const b = process.platform === "win32" ? root.toLowerCase() : root;
	return a === b || a.startsWith(b + sep);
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
	if (typeof rawPath !== "string" || rawPath.length === 0 || !isAbsoluteHostPath(rawPath)) {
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

// ---- logic view: highlight annotations storage ---------------------------
/** Highlights live under the DSH home in a fixed, per-session JSON file. */
const HIGHLIGHT_DIR_NAME = "serenity-highlights";
/** Read the DSH home path from the context, falling back to the user profile. */
function dshHomeOf(ctx) {
	const provided = typeof ctx.get === "function" ? ctx.get("dshHomePath") : void 0;
	if (typeof provided === "string" && provided !== "") return provided;
	return process.env.DSH_HOME || (process.env.USERPROFILE ? join(process.env.USERPROFILE, ".dsh") : process.cwd());
}
/** Absolute path of one session's highlight file (id is a safe segment already). */
function highlightFile(ctx, sessionId) {
	return join(dshHomeOf(ctx), HIGHLIGHT_DIR_NAME, String(sessionId) + ".json");
}
/** Load highlights for a session; returns [] when absent or unreadable. */
async function loadHighlights(ctx, sessionId) {
	const { readFile } = await import("node:fs/promises");
	const file = highlightFile(ctx, sessionId);
	try {
		const parsed = JSON.parse(await readFile(file, "utf8"));
		if (Array.isArray(parsed)) return parsed;
		if (parsed !== null && typeof parsed === "object" && Array.isArray(parsed.highlights)) return parsed.highlights;
	} catch {}
	return [];
}
/** Persist a session's highlight list atomically (mkdir -p + tmp rename). */
async function saveHighlights(ctx, sessionId, highlights) {
	const { mkdir, writeFile, rename } = await import("node:fs/promises");
	const { dirname } = await import("node:path");
	const file = highlightFile(ctx, sessionId);
	await mkdir(dirname(file), { recursive: true });
	const tmp = file + ".tmp";
	await writeFile(tmp, JSON.stringify({ sessionId, highlights }, null, 2), "utf8");
	await rename(tmp, file);
}
/** Read a JSON request body (bounded). */
async function readJsonBody(req, maxBytes = 1024 * 1024) {
	return await new Promise((resolve, reject) => {
		let size = 0;
		const chunks = [];
		req.on("data", (chunk) => {
			size += chunk.length;
			if (size > maxBytes) { reject(httpError(413, "body-too-large", "request body exceeds the size cap")); req.destroy(); return; }
			chunks.push(chunk);
		});
		req.on("end", () => {
			try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); } catch { reject(httpError(400, "bad-json", "request body must be valid JSON")); }
		});
		req.on("error", reject);
	});
}


// ---- logic view: fold a session log into Q&A nodes ------------------------
/** Max nodes returned by default (long conversations: keep the view snappy). */
const LOGIC_DEFAULT_LIMIT = 500;
/** Hard cap so one request can never explode the response. */
const LOGIC_MAX_LIMIT = 2000;
/** Cap question/answer length per node (chars) to keep payloads bounded. */
const LOGIC_TEXT_CAP = 20000;

/** Strip markdown fences/emphasis so card titles stay readable. */
function cleanTitle(text) {
	return text.replace(/```[\s\S]*?```/g, " ").replace(/[#*`>~|\[\]()]/g, "").replace(/\s+/g, " ").trim();
}
/** Join a message's text blocks; reasoning and tool-calls are excluded. */
function messageText(message) {
	if (message === null || typeof message !== "object" || !Array.isArray(message.content)) return "";
	return message.content.filter((block) => block !== null && typeof block === "object" && block.type === "text" && typeof block.text === "string").map((block) => block.text).join("\n");
}
/** Extract the model's final answer from an assistant message (no reasoning). */
function assistantAnswer(data) {
	return messageText(data !== null && typeof data === "object" ? data.message : null);
}
/** Extract a user prompt from a user/message event. */
function userQuestion(data) {
	return messageText(data);
}
/** Fold a session's raw events into Q&A nodes, tail-first capped at limit. */
function foldLogicNodes(events, limit) {
	const cap = Math.max(1, Math.min(LOGIC_MAX_LIMIT, limit));
	const nodes = [];
	let current = null;
	// Walk from the newest event backwards; collect up to `cap` answered nodes.
	for (let i = events.length - 1; i >= 0; i--) {
		const event = events[i];
		if (event === null || typeof event !== "object") continue;
		const { type, seq, time, data } = event;
		if (type === "assistant/message") {
			const answer = assistantAnswer(data);
			if (answer.trim() !== "") {
				if (current === null) current = { id: "node-" + seq, seq, time, question: "", answer };
				else current.answer = answer + "\n\n" + current.answer;
			}
		} else if (type === "user/message" && current !== null) {
			const question = userQuestion(data);
			if (question.trim() === "") continue;
			current.question = question;
			nodes.push(current);
			current = null;
			if (nodes.length >= cap) break;
		}
	}
	// If the last open node has a question but we never closed it, drop it (no answer tail).
	if (current !== null && current.question.trim() !== "") {
		// Only reachable when the final assistant answer exists but its question is empty; drop.
	}
	nodes.reverse();
	return nodes.map((node) => {
		const question = node.question.slice(0, LOGIC_TEXT_CAP);
		const answer = node.answer.slice(0, LOGIC_TEXT_CAP);
		return {
			id: node.id,
			seq: node.seq,
			time: node.time,
			title: cleanTitle(question.split("\n")[0]).slice(0, 80) || "(untitled)",
			summary: cleanTitle(answer).slice(0, 160),
			question,
			answer
		};
	});
}
/** Build the logic-view payload for one session id. */
async function logicViewFor(ctx, sessionId, limit) {
	const sessionQuery = ctx.get("sessionQuery");
	if (sessionQuery === void 0 || typeof sessionQuery.readSession !== "function") {
		throw httpError(503, "session-query-unavailable", "the session-query service is not mounted in this profile");
	}
	let loaded;
	try {
		loaded = await sessionQuery.readSession(sessionId);
	} catch (error) {
		throw httpError(404, "session-not-found", "failed to read session " + sessionId + ": " + (error instanceof Error ? error.message : String(error)));
	}
	const nodes = foldLogicNodes(Array.isArray(loaded?.events) ? loaded.events : [], limit);
	return {
		sessionId,
		title: loaded?.session?.title ?? null,
		cwd: loaded?.session?.cwd ?? null,
		limit: nodes.length,
		total: nodes.length,
		nodes
	};
}

// ---- logic view: LRU result cache (stat-revision fingerprint + TTL) -------
/** Max cached sessions; evicts oldest on overflow. */
const LOGIC_CACHE_MAX = 50;
/** Live sessions append constantly: skip re-read within this window. */
const LOGIC_CACHE_TTL_MS = 3000;
/** sessionId -> { rev, at, payload } (payload = the response body). */
const logicCache = new Map();
/** Best-effort stat-derived session revision (undefined when unavailable). */
async function logicRevision(ctx, sessionId) {
	const persistence = ctx.get("sessionPersistence");
	if (persistence === void 0 || typeof persistence.readStoredRevision !== "function") return void 0;
	try {
		return await persistence.readStoredRevision(sessionId);
	} catch {
		return void 0;
	}
}
/** Build the logic-view payload for one session id, honoring the LRU cache. */
async function logicViewCached(ctx, sessionId, limit, refresh) {
	const now = Date.now();
	const rev = await logicRevision(ctx, sessionId);
	const cached = logicCache.get(sessionId);
	// Live sessions append continuously, so the stat revision churns; within the
	// TTL window a stale-but-recent payload is fine. refresh=1 bypasses the window.
	if (refresh !== true && cached !== void 0 && now - cached.at < LOGIC_CACHE_TTL_MS) {
		return cached.payload;
	}
	if (refresh !== true && cached !== void 0 && rev !== void 0 && rev === cached.rev) {
		return cached.payload;
	}
	const payload = await logicViewFor(ctx, sessionId, limit);
	logicCache.set(sessionId, { rev, at: now, payload });
	if (logicCache.size > LOGIC_CACHE_MAX) {
		let oldestKey = null;
		let oldestAt = Number.POSITIVE_INFINITY;
		for (const [key, entry] of logicCache) if (entry.at < oldestAt) {
			oldestAt = entry.at;
			oldestKey = key;
		}
		if (oldestKey !== null) logicCache.delete(oldestKey);
	}
	return payload;
}

function apply(ctx) {
	// ws / node-pty resolve against the DSH install module graph (the profile
	// node_modules chain anchored at ctx.baseUrl) -?this repo may live outside it.
	// ctx.baseUrl is a file:// URL string (Windows: convert to a plain path).
	const anchorRaw = typeof ctx.baseUrl === "string" && ctx.baseUrl !== "" ? ctx.baseUrl : process.cwd();
	const anchor = anchorRaw.startsWith("file:") ? fileURLToPath(anchorRaw) : anchorRaw;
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

	// ---- logic view: Q&A node folding over the selected session ----
	ctx.effect(() => ctx.webServer.register({
		kind: "prefix",
		path: "/local/logic-view",
		handler: async (req, res) => {
			try {
				const url = new URL(req.url ?? "/", "http://x");
				const op = url.pathname.slice("/local/logic-view/".length);
				const sessionId = url.searchParams.get("sessionId") ?? "";
				if (sessionId === "") {
					sendJson(res, 400, { error: { code: "bad-session", message: "sessionId is required" } });
					return;
				}
				// highlight annotation read/write
				if (op === "highlights") {
					if (req.method === "GET") {
						sendJson(res, 200, { sessionId, highlights: await loadHighlights(ctx, sessionId) });
						return;
					}
					if (req.method === "POST") {
						const body = await readJsonBody(req);
						const action = body?.action;
						const highlight = body?.highlight;
						if (highlight === null || typeof highlight !== "object") {
							sendJson(res, 400, { error: { code: "bad-highlight", message: "highlight object is required" } });
							return;
						}
						const list = await loadHighlights(ctx, sessionId);
						if (action === "remove") {
							const id = typeof highlight.id === "string" ? highlight.id : "";
							const next = id === "" ? list : list.filter((item) => item.id !== id);
							await saveHighlights(ctx, sessionId, next);
							sendJson(res, 200, { sessionId, highlights: next });
							return;
						}
						// add (dedupe by id) or replace
						const id = typeof highlight.id === "string" && highlight.id !== "" ? highlight.id : "hl-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
						const entry = { ...highlight, id };
						const next = list.filter((item) => item.id !== id).concat([entry]);
						await saveHighlights(ctx, sessionId, next);
						sendJson(res, 200, { sessionId, highlights: next });
						return;
					}
					sendJson(res, 405, { error: { code: "method", message: "method not allowed" } });
					return;
				}
				if (op !== "session") {
					sendJson(res, 400, { error: { code: "bad-op", message: "unknown operation" } });
					return;
				}
				if (req.method !== "GET") {
					sendJson(res, 405, { error: { code: "method", message: "method not allowed" } });
					return;
				}
				const limitRaw = url.searchParams.get("limit");
				const limit = limitRaw === null || limitRaw === "" ? LOGIC_DEFAULT_LIMIT : Number.parseInt(limitRaw, 10);
				const refresh = url.searchParams.get("refresh") === "1";
				sendJson(res, 200, await logicViewCached(ctx, sessionId, Number.isFinite(limit) ? limit : LOGIC_DEFAULT_LIMIT, refresh));
			} catch (error) {
				const status = error instanceof Error && typeof error.status === "number" ? error.status : 500;
				const code = error instanceof Error && typeof error.code === "string" ? error.code : "internal";
				sendJson(res, status, { error: { code, message: error instanceof Error ? error.message : String(error) } });
			}
		}
	}), "serenity-host: logic view");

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
				// Windows has no $SHELL/zsh: prefer the user's shell, else ComSpec
				// (cmd.exe) or Windows PowerShell when available.
				const shell = process.env.SHELL
					|| (process.platform === "win32"
						? (process.env.ComSpec || "powershell.exe")
						: "/bin/zsh");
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
