window.__ModuleLoader__.load({
	id: "@dsh-local/serenity-ai",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		// Serenity AI — one client bundle: MemOS launcher, workspace Files view, Terminal view.

		//#region memos-button
		const memosCssVar = ".dsh-memos-trigger{box-sizing:border-box;cursor:pointer;width:100%;height:42px;color:var(--dsw-alias-label-primary);background:0 0;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;flex:none;align-items:center;gap:8px;margin:0 0 4px;padding:0 10px 0 8px;font-family:inherit;font-size:14px;line-height:22px;display:flex;overflow:hidden}.dsh-memos-trigger:hover{background:var(--dsw-alias-interactive-bg-hover)}.dsh-memos-mark{flex:none;justify-content:center;align-items:center;height:24px;color:#fff;background:linear-gradient(135deg,#5b8cff,#8a5cff);border-radius:8px;padding:0 7px;font-family:var(--ds-font-family-code);font-size:11px;font-weight:700;letter-spacing:.02em;line-height:24px;display:inline-flex}.dsh-memos-label{white-space:nowrap;overflow:hidden}.dsh-memos-trigger.dsh-memos-rail{justify-content:center;gap:0;width:36px;height:36px;margin:0;padding:0;border-radius:50%;border-color:transparent}.dsh-memos-trigger.dsh-memos-rail .dsh-memos-mark{padding:0 4px}";
		const memosTagId = "@dsh-local/serenity-ai/memos.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(memosTagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-local/serenity-ai";
			tag.dataset.pluginCss = memosTagId;
			tag.textContent = memosCssVar;
			document.head.appendChild(tag);
		}
		/**
		* Render the MemOS launcher: a horizontal footer button (icon = the MemOS
		* wordmark chip) that opens the MemOS viewer in a new tab; collapses to a
		* round rail mark when the sidebar is in rail mode.
		* @param props - composed slot props ({@link wide} from the sidebar shell).
		* @returns the button element tree.
		*/
		function MemosButton({ wide }) {
			return (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "dsh-memos-trigger" + (wide ? "" : " dsh-memos-rail"),
				"aria-label": "MemOS",
				title: "MemOS",
				onClick: () => {
					window.open("http://127.0.0.1:18801", "_blank", "noopener");
				},
				children: [(0, react_jsx_runtime.jsx)("span", {
					className: "dsh-memos-mark",
					"aria-hidden": "true",
					children: "MemOS"
				}), wide && (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-memos-label",
					children: "MemOS"
				})]
			});
		}
		//#endregion
		//#region workspace-files
		const filesCssVar = ".wf-root{box-sizing:border-box;height:100%;min-width:0;flex-direction:column;display:flex;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}.wf-centered{align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary);padding:24px}.wf-toolbar{box-sizing:border-box;flex:none;align-items:center;gap:8px;border-bottom:1px solid var(--dsw-alias-border-l2);padding:8px 12px;display:flex;flex-wrap:wrap}.wf-path{color:var(--dsw-alias-label-secondary);min-width:0;text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden;font-family:var(--ds-font-family-code);font-size:12px}.wf-btn{box-sizing:border-box;cursor:pointer;height:28px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-floating-fill);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:0 10px;font-family:inherit;font-size:12px;line-height:26px;white-space:nowrap}.wf-btn:hover{background:var(--dsw-alias-button-floating-hover)}.wf-select{height:28px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;font-family:inherit;font-size:12px}.wf-toggle{align-items:center;gap:5px;display:inline-flex;color:var(--dsw-alias-label-secondary);font-size:12px;white-space:nowrap;cursor:pointer}.wf-split{min-height:0;flex:1;display:flex}.wf-tree{box-sizing:border-box;min-width:0;flex:0 0 42%;overflow:auto;padding:6px 4px 12px}.wf-row{box-sizing:border-box;align-items:center;gap:6px;height:26px;border-radius:6px;padding-right:8px;display:flex;cursor:pointer;white-space:nowrap}.wf-row:hover{background:var(--dsw-alias-interactive-bg-hover)}.wf-row-selected{background:var(--dsw-specific-sidebar-nav-item-active)}.wf-caret{flex:none;justify-content:center;align-items:center;width:14px;color:var(--dsw-alias-label-secondary);font-size:10px;display:inline-flex}.wf-caret-empty{color:transparent}.wf-spinner{width:9px;height:9px;border:1.5px solid var(--dsw-alias-border-l3);border-top-color:var(--dsw-alias-label-secondary);border-radius:50%;animation:wf-spin .7s linear infinite}.wf-folder-icon,.wf-file-icon{flex:none;color:var(--dsw-alias-label-tertiary)}.wf-name{min-width:0;text-overflow:ellipsis;overflow:hidden}.wf-size{color:var(--dsw-alias-label-tertiary);font-size:11px;font-variant-numeric:tabular-nums;margin-left:auto;flex:none}.wf-error{color:var(--dsw-alias-state-error-primary);font-size:12px;padding:6px 10px}.wf-preview{box-sizing:border-box;min-width:0;flex:1;flex-direction:column;border-left:1px solid var(--dsw-alias-border-l2);display:flex}.wf-preview-empty{align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary)}.wf-preview-bar{box-sizing:border-box;flex:none;align-items:center;gap:8px;border-bottom:1px solid var(--dsw-alias-border-l2);padding:8px 12px;display:flex}.wf-preview-name{min-width:0;text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden;font-weight:500}.wf-preview-center{flex:1;min-height:0;justify-content:center;align-items:center;padding:24px;display:flex;color:var(--dsw-alias-label-secondary)}.wf-preview-text-wrap{flex:1;min-height:0;overflow:auto}.wf-preview-text{margin:0;padding:14px 16px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-markdown-code-block);font-family:var(--ds-font-family-code);font-size:12.5px;line-height:1.6;white-space:pre-wrap;word-break:break-word}.wf-preview-image-wrap{flex:1;min-height:0;overflow:auto;padding:16px;display:flex}.wf-preview-image{max-width:100%;max-height:100%;margin:auto;object-fit:contain;border-radius:8px}.wf-truncated{color:var(--dsw-alias-label-tertiary);padding:6px 16px 12px;font-size:12px}.wf-muted{color:var(--dsw-alias-label-tertiary)}@keyframes wf-spin{to{transform:rotate(360deg)}}";
		const filesTagId = "@dsh-local/serenity-ai/files.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(filesTagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-local/serenity-ai";
			tag.dataset.pluginCss = filesTagId;
			tag.textContent = filesCssVar;
			document.head.appendChild(tag);
		}
		//#region locales
		/** Dictionary namespace owned by this plugin. */
		const FILES_NS = "workspace-files";
		/** Simplified Chinese dictionary (key-set source of truth). */
		const zh = {
			"view.files": "文件",
			"refresh": "刷新",
			"collapseAll": "收起全部",
			"showHidden": "显示隐藏文件",
			"sortBy": "排序",
			"sort.name": "名称",
			"sort.size": "大小",
			"sort.mtime": "修改时间",
			"openExternal": "在应用中打开",
			"closePreview": "关闭预览",
			"loading": "加载中…",
			"empty": "空目录",
			"error": "加载失败",
			"binary": "二进制文件，无法预览",
			"truncated": "文件过大，仅预览前 512 KB",
			"noWorkspace": "暂无工作区目录",
			"preview": "预览",
			"root": "工作区根"
		};
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			"view.files": "Files",
			"refresh": "Refresh",
			"collapseAll": "Collapse all",
			"showHidden": "Show hidden",
			"sortBy": "Sort",
			"sort.name": "Name",
			"sort.size": "Size",
			"sort.mtime": "Modified",
			"openExternal": "Open in app",
			"closePreview": "Close preview",
			"loading": "Loading…",
			"empty": "Empty directory",
			"error": "Load failed",
			"binary": "Binary file — no preview",
			"truncated": "File too large — previewing the first 512 KB",
			"noWorkspace": "No workspace directory",
			"preview": "Preview",
			"root": "Workspace root"
		};
		//#endregion
		//#region helpers
		const LIST_URL = "/local/workspace-files/list";
		const CONTENT_URL = "/local/workspace-files/content";
		const RAW_URL = "/local/workspace-files/raw";
		const PREVIEW_MAX_BYTES = 512 * 1024;
		const PREVIEW_CACHE_LIMIT = 24;
		function formatSize(bytes) {
			if (!Number.isFinite(bytes) || bytes <= 0) return "";
			if (bytes < 1024) return bytes + " B";
			if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
			if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
			return (bytes / (1024 * 1024 * 1024)).toFixed(1) + " GB";
		}
		async function fetchJson(url, signal) {
			const response = await fetch(url, { signal });
			if (!response.ok) {
				let message = "HTTP " + response.status;
				try {
					const body = await response.json();
					if (body && body.error && typeof body.error.message === "string") message = body.error.message;
				} catch {}
				throw new Error(message);
			}
			return response.json();
		}
		function sortEntries(entries, sortBy) {
			const list = entries.slice();
			list.sort((a, b) => {
				if (a.kind !== b.kind) return a.kind === "dir" ? -1 : 1;
				if (sortBy === "size") return b.size - a.size || a.name.localeCompare(b.name);
				if (sortBy === "mtime") return b.mtimeMs - a.mtimeMs || a.name.localeCompare(b.name);
				return a.name.localeCompare(b.name);
			});
			return list;
		}
		/** Evict the oldest cached preview beyond the LRU cap, revoking image URLs. */
		function trimPreviewCache(cache) {
			if (cache.size <= PREVIEW_CACHE_LIMIT) return;
			const oldestKey = cache.keys().next().value;
			const evicted = cache.get(oldestKey);
			if (evicted !== void 0 && evicted.kind === "image" && evicted.objectUrl !== void 0) URL.revokeObjectURL(evicted.objectUrl);
			cache.delete(oldestKey);
		}
		//#endregion
		//#region icons
		function FolderIcon() {
			return (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 14,
				height: 14,
				"aria-hidden": "true",
				className: "wf-folder-icon",
				children: (0, react_jsx_runtime.jsx)("path", { d: "M1.5 3.5h3.4l1.6 2h8v6.5a1.5 1.5 0 0 1-1.5 1.5H3a1.5 1.5 0 0 1-1.5-1.5v-8.5z", fill: "currentColor" })
			});
		}
		function FileIcon() {
			return (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 16 16",
				width: 14,
				height: 14,
				"aria-hidden": "true",
				className: "wf-file-icon",
				children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
					children: [(0, react_jsx_runtime.jsx)("path", { d: "M9.5 1.5H4.5A1.5 1.5 0 0 0 3 3v10a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 13 13V5.5L9.5 1.5z", fill: "currentColor", opacity: .9 }), (0, react_jsx_runtime.jsx)("path", { d: "M9.5 1.5V5h3.5", fill: "none", stroke: "var(--dsw-alias-label-primary)", strokeWidth: 1 }) ]
				})
			});
		}
		//#endregion
		//#region TreeRow
		/** One tree row (memoized; handlers are stable). */
		const TreeRow = react.memo(function TreeRow({ entry, depth, open, loading, selected, onToggle, onSelect, showSize }) {
			const isDir = entry.kind === "dir";
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-row" + (selected ? " wf-row-selected" : ""),
				style: { paddingLeft: 10 + depth * 16 },
				onClick: () => {
					if (isDir) onToggle(entry.path);
					else onSelect(entry.path, entry.name);
				},
				role: "treeitem",
				"aria-expanded": isDir ? open : void 0,
				title: entry.path,
				children: [(0, react_jsx_runtime.jsx)("span", {
					className: "wf-caret" + (isDir ? "" : " wf-caret-empty"),
					children: isDir ? (loading ? (0, react_jsx_runtime.jsx)("span", { className: "wf-spinner" }) : open ? "▾" : "▸") : ""
				}), isDir ? (0, react_jsx_runtime.jsx)(FolderIcon, {}) : (0, react_jsx_runtime.jsx)(FileIcon, {}), (0, react_jsx_runtime.jsx)("span", {
					className: "wf-name",
					children: entry.name
				}), showSize && !isDir ? (0, react_jsx_runtime.jsx)("span", {
					className: "wf-size",
					children: formatSize(entry.size)
				}) : null]
			});
		});
		//#endregion
		//#region PreviewPane
		/** Right-hand preview: text (capped) / image (object URL) / binary notice. */
		function PreviewPane({ target, name, onClose, onOpenExternal, t }) {
			const [state, setState] = react.useState({ status: "idle" });
			const cache = react.useRef(new Map()).current;
			react.useEffect(() => {
				if (target === null) {
					setState({ status: "idle" });
					return;
				}
				const cached = cache.get(target);
				if (cached !== void 0) {
					setState({ status: "ready", ...cached });
					return;
				}
				let cancelled = false;
				const controller = new AbortController();
				setState({ status: "loading" });
				fetchJson(CONTENT_URL + "?path=" + encodeURIComponent(target) + "&maxBytes=" + PREVIEW_MAX_BYTES, controller.signal).then((data) => {
					if (cancelled) return;
					if (data.kind === "image") {
						return fetch(RAW_URL + "?path=" + encodeURIComponent(target), { signal: controller.signal }).then((response) => {
							if (!response.ok) throw new Error("HTTP " + response.status);
							return response.blob();
						}).then((blob) => {
							if (cancelled) return;
							const url = URL.createObjectURL(blob);
							cache.set(target, { kind: "image", objectUrl: url, contentType: data.contentType, size: data.size });
							trimPreviewCache(cache);
							setState({ status: "ready", kind: "image", objectUrl: url, size: data.size });
						});
					}
					cache.set(target, data);
					trimPreviewCache(cache);
					setState({ status: "ready", ...data });
				}).catch((error) => {
					if (cancelled || error.name === "AbortError") return;
					setState({ status: "error", error: error.message });
				});
				return () => {
					cancelled = true;
					controller.abort();
				};
			}, [target, cache]);
			const imageUrl = state.status === "ready" && state.kind === "image" ? state.objectUrl : null;
			react.useEffect(() => () => {
				if (imageUrl !== null) URL.revokeObjectURL(imageUrl);
			}, [imageUrl]);
			if (target === null || state.status === "idle") return (0, react_jsx_runtime.jsx)("div", {
				className: "wf-preview wf-preview-empty",
				children: t("preview")
			});
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-preview",
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "wf-preview-bar",
					children: [(0, react_jsx_runtime.jsx)("span", {
						className: "wf-preview-name",
						title: target,
						children: name || target
					}), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-btn",
						onClick: () => onOpenExternal(target),
						children: t("openExternal")
					}), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-btn",
						onClick: onClose,
						children: t("closePreview")
					})]
				}), state.status === "loading" ? (0, react_jsx_runtime.jsx)("div", {
					className: "wf-preview-center",
					children: t("loading")
				}) : state.status === "error" ? (0, react_jsx_runtime.jsx)("div", {
					className: "wf-preview-center wf-error",
					children: t("error") + ": " + state.error
				}) : state.kind === "image" ? (0, react_jsx_runtime.jsx)("div", {
					className: "wf-preview-image-wrap",
					children: (0, react_jsx_runtime.jsx)("img", {
						className: "wf-preview-image",
						src: imageUrl !== null ? imageUrl : void 0,
						alt: name || target
					})
				}) : state.kind === "binary" ? (0, react_jsx_runtime.jsx)("div", {
					className: "wf-preview-center wf-muted",
					children: t("binary")
				}) : (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-preview-text-wrap",
					children: [(0, react_jsx_runtime.jsx)("pre", {
						className: "wf-preview-text",
						children: state.content
					}), state.truncated ? (0, react_jsx_runtime.jsx)("div", {
						className: "wf-truncated",
						children: t("truncated")
					}) : null]
				})]
			});
		}
		//#endregion
		//#region FilesView
		/**
		* Workspace file tree view. Renders the active session's workspace
		* directory as a lazily expanded tree with an inline preview pane.
		* @param props - composed slot props (session + injected services).
		* @returns the view element tree.
		*/
		function FilesView({ sessionId, sessions, workspaces, locale }) {
			const t = locale.bind(FILES_NS);
			// Follow the left-side selection in real time: both stores push through
			// useSyncExternalStore (session list carries `current`; workspace list
			// carries the canonical paths). Root = the selected session's workspace
			// path, falling back to that session's cwd for non-workspace sessions.
			const sessionsSnapshot = react.useSyncExternalStore(sessions.list.subscribe, sessions.list.getSnapshot);
			const workspacesSnapshot = react.useSyncExternalStore(workspaces.list.subscribe, workspaces.list.getSnapshot);
			const selectedSessionId = sessionsSnapshot.current ?? sessionId;
			const cwd = selectedSessionId === void 0 ? void 0 : sessionsSnapshot.byId[selectedSessionId]?.cwd;
			const workspacePath = selectedSessionId === void 0 ? void 0 : (workspacesSnapshot.items ?? []).find((workspace) => workspace.sessionIds.includes(selectedSessionId))?.path;
			const root = typeof workspacePath === "string" && workspacePath !== "" ? workspacePath : typeof cwd === "string" && cwd !== "" ? cwd : null;

			const [sortBy, setSortBy] = react.useState("name");
			const [showHidden, setShowHidden] = react.useState(false);
			const [nodes, setNodes] = react.useState(() => new Map());
			const nodesRef = react.useRef(nodes);
			nodesRef.current = nodes;
			const [expanded, setExpanded] = react.useState(() => new Set());
			const expandedRef = react.useRef(expanded);
			expandedRef.current = expanded;
			const inflight = react.useRef(new Map());
			const rootRef = react.useRef(root);
			rootRef.current = root;
			const [selected, setSelected] = react.useState(null);
			const [selectedName, setSelectedName] = react.useState("");
			const [previewTarget, setPreviewTarget] = react.useState(null);
			const [refreshTick, setRefreshTick] = react.useState(0);

			/** Fetch one directory level with dedupe + abort. */
			const load = react.useCallback((path, force) => {
				const current = nodesRef.current.get(path);
				if (!force && current !== void 0 && (current.status === "loading" || current.status === "ready")) return;
				const previous = inflight.current.get(path);
				if (previous !== void 0) previous.abort();
				const controller = new AbortController();
				inflight.current.set(path, controller);
				setNodes((map) => {
					const next = new Map(map);
					next.set(path, { status: "loading" });
					return next;
				});
				fetchJson(LIST_URL + "?path=" + encodeURIComponent(path), controller.signal).then((data) => {
					inflight.current.delete(path);
					setNodes((map) => {
						const next = new Map(map);
						next.set(path, { status: "ready", entries: data.entries ?? [], truncated: !!data.truncated });
						return next;
					});
				}).catch((error) => {
					if (error.name === "AbortError") return;
					inflight.current.delete(path);
					setNodes((map) => {
						const next = new Map(map);
						next.set(path, { status: "error", error: error.message });
						return next;
					});
				});
			}, []);

			/** Follow the session's workspace root (and refresh). */
			react.useEffect(() => {
				if (root === null) return;
				setExpanded(new Set([root]));
				setSelected(null);
				setSelectedName("");
				setPreviewTarget(null);
				load(root, true);
			}, [root, refreshTick, load]);

			const refresh = react.useCallback(() => {
				for (const controller of inflight.current.values()) controller.abort();
				inflight.current.clear();
				setNodes(new Map());
				setSelected(null);
				setSelectedName("");
				setPreviewTarget(null);
				setRefreshTick((value) => value + 1);
			}, []);

			const collapseAll = react.useCallback(() => {
				const base = rootRef.current;
				setExpanded(new Set(base !== null ? [base] : []));
			}, []);

			const toggle = react.useCallback((path) => {
				const opening = !expandedRef.current.has(path);
				setExpanded((previous) => {
					const next = new Set(previous);
					if (opening) next.add(path);
					else next.delete(path);
					return next;
				});
				if (opening) load(path, false);
			}, [load]);

			const selectFile = react.useCallback((path, name) => {
				setSelected(path);
				setSelectedName(name);
			}, []);

			/** Debounce the preview target so fast row scanning does not fire fetches. */
			react.useEffect(() => {
				if (selected === null) {
					setPreviewTarget(null);
					return;
				}
				const timer = window.setTimeout(() => setPreviewTarget(selected), 250);
				return () => window.clearTimeout(timer);
			}, [selected]);

			if (root === null) return (0, react_jsx_runtime.jsx)("div", {
				className: "wf-root wf-centered",
				children: t("noWorkspace")
			});

			const renderLevel = (dirPath, depth) => {
				const state = nodes.get(dirPath);
				if (state === void 0 || state.status === "loading") return null;
				if (state.status === "error") return (0, react_jsx_runtime.jsx)("div", {
					className: "wf-error",
					style: { paddingLeft: 26 + depth * 16 },
					children: t("error") + ": " + state.error
				});
				if (state.entries.length === 0) return (0, react_jsx_runtime.jsx)("div", {
					className: "wf-muted",
					style: { paddingLeft: 26 + depth * 16, paddingTop: 4 },
					children: t("empty")
				});
				const rows = sortEntries(state.entries.filter((entry) => showHidden || !entry.hidden), sortBy);
				return (0, react_jsx_runtime.jsx)("div", {
					className: "wf-children",
					children: rows.map((entry) => {
						const isDir = entry.kind === "dir";
						const open = expanded.has(entry.path);
						const childState = nodes.get(entry.path);
						return (0, react_jsx_runtime.jsxs)(react.Fragment, {
							key: entry.path,
							children: [(0, react_jsx_runtime.jsx)(TreeRow, {
								entry,
								depth,
								open,
								loading: childState !== void 0 && childState.status === "loading",
								selected: selected === entry.path,
								onToggle: toggle,
								onSelect: selectFile,
								showSize: sortBy !== "name"
							}), isDir && open ? renderLevel(entry.path, depth + 1) : null]
						});
					})
				});
			};

			return (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-root",
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "wf-toolbar",
					children: [(0, react_jsx_runtime.jsx)("span", {
						className: "wf-path",
						title: root,
						children: root
					}), (0, react_jsx_runtime.jsx)("select", {
						className: "wf-select",
						value: sortBy,
						onChange: (event) => setSortBy(event.target.value),
						"aria-label": t("sortBy"),
						children: [(0, react_jsx_runtime.jsx)("option", { value: "name", children: t("sort.name") }), (0, react_jsx_runtime.jsx)("option", { value: "size", children: t("sort.size") }), (0, react_jsx_runtime.jsx)("option", { value: "mtime", children: t("sort.mtime") })]
					}), (0, react_jsx_runtime.jsxs)("label", {
						className: "wf-toggle",
						children: [(0, react_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: showHidden,
							onChange: (event) => setShowHidden(event.target.checked)
						}), t("showHidden")]
					}), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-btn",
						onClick: collapseAll,
						children: t("collapseAll")
					}), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-btn",
						onClick: refresh,
						children: t("refresh")
					})]
				}), (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-split",
					children: [(0, react_jsx_runtime.jsx)("div", {
						className: "wf-tree",
						role: "tree",
						children: renderLevel(root, 0)
					}), (0, react_jsx_runtime.jsx)(PreviewPane, {
						target: previewTarget,
						name: selectedName,
						onClose: () => setSelected(null),
						onOpenExternal: (path) => {
							workspaces.openPath(path).catch((error) => console.error(error));
						},
						t
					})]
				})]
			});
		}
		//#endregion
		//#region terminal
		const terminalCssVar = ".tm-root{box-sizing:border-box;height:100%;min-width:0;flex-direction:column;display:flex;background:#f2f2f2;color:#1f1f1f}.tm-bar{box-sizing:border-box;flex:none;align-items:center;gap:8px;border-bottom:1px solid #d8d8d8;background:#eaeaea;padding:6px 12px;display:flex}.tm-path{color:#4a4a4a;min-width:0;text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden;font-family:Menlo,Monaco,monospace;font-size:12px}.tm-status{color:#6a6a6a;font-size:12px;white-space:nowrap}.tm-btn{box-sizing:border-box;cursor:pointer;height:26px;color:#1f1f1f;background:#fafafa;border:1px solid #c9c9c9;border-radius:8px;padding:0 10px;font-family:inherit;font-size:12px;line-height:24px;white-space:nowrap}.tm-btn:hover{background:#e6e6e6}.tm-body{box-sizing:border-box;flex:1;min-height:0;padding:4px 0 0 4px;overflow:hidden;background:#f2f2f2}.tm-body .xterm{height:100%}";
		const terminalTagId = "@dsh-local/serenity-ai/terminal.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(terminalTagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-local/serenity-ai";
			tag.dataset.pluginCss = terminalTagId;
			tag.textContent = terminalCssVar;
			document.head.appendChild(tag);
		}
		//#region locales
		/** Dictionary namespace owned by this plugin. */
		const TERMINAL_NS = "terminal";
		/** Simplified Chinese dictionary (key-set source of truth). */
		const terminalZh = {
			"view.terminal": "终端",
			"connecting": "连接中…",
			"ready": "",
			"closed": "连接已断开",
			"error": "连接失败",
			"reconnect": "重连",
			"noWorkspace": "暂无工作区目录"
		};
		/** English dictionary, checked complete against the zh key set. */
		const terminalEn = {
			"view.terminal": "Terminal",
			"connecting": "Connecting…",
			"ready": "",
			"closed": "Disconnected",
			"error": "Connection failed",
			"reconnect": "Reconnect",
			"noWorkspace": "No workspace directory"
		};
		//#endregion
		//#region xterm loader
		const XTERM_BASE = "/local/terminal/xterm";
		let xtermCssLinked = false;
		let xtermPromise = null;
		function loadScript(src) {
			return new Promise((resolve, reject) => {
				const element = document.createElement("script");
				element.src = src;
				element.onload = () => resolve();
				element.onerror = () => reject(new Error("failed to load " + src));
				document.head.appendChild(element);
			});
		}
		/** Load the xterm runtime once (classic scripts expose window.Terminal / window.FitAddon). */
		function loadXterm() {
			if (xtermPromise !== null) return xtermPromise;
			xtermPromise = (async () => {
				if (typeof window !== "undefined" && !xtermCssLinked) {
					xtermCssLinked = true;
					const link = document.createElement("link");
					link.rel = "stylesheet";
					link.href = XTERM_BASE + "/xterm.css";
					document.head.appendChild(link);
				}
				if (typeof window !== "undefined" && typeof window.Terminal !== "undefined") return;
				await loadScript(XTERM_BASE + "/xterm.js");
				await loadScript(XTERM_BASE + "/xterm-addon-fit.js");
			})();
			return xtermPromise;
		}
		function fitAddonConstructor() {
			if (typeof window === "undefined") return void 0;
			const module = window.FitAddon;
			if (module === void 0) return void 0;
			return module.FitAddon || module;
		}
		//#endregion
		//#region TerminalView
		/**
		* The terminal view. Root = the workspace of the selected session (left
		* sidebar / conversation scope), re-derived in real time; the PTY is
		* re-spawned in that directory whenever the root changes.
		* @param props - composed slot props (session + injected services).
		* @returns the view element tree.
		*/
		function TerminalView({ sessionId, sessions, workspaces, locale }) {
			const t = locale.bind(TERMINAL_NS);
			const sessionsSnapshot = react.useSyncExternalStore(sessions.list.subscribe, sessions.list.getSnapshot);
			const workspacesSnapshot = react.useSyncExternalStore(workspaces.list.subscribe, workspaces.list.getSnapshot);
			const selectedSessionId = sessionsSnapshot.current ?? sessionId;
			const cwd = selectedSessionId === void 0 ? void 0 : sessionsSnapshot.byId[selectedSessionId]?.cwd;
			const workspacePath = selectedSessionId === void 0 ? void 0 : (workspacesSnapshot.items ?? []).find((workspace) => workspace.sessionIds.includes(selectedSessionId))?.path;
			const root = typeof workspacePath === "string" && workspacePath !== "" ? workspacePath : typeof cwd === "string" && cwd !== "" ? cwd : null;

			const containerRef = react.useRef(null);
			const termRef = react.useRef(null);
			const fitRef = react.useRef(null);
			const wsRef = react.useRef(null);
			const rootRef = react.useRef(root);
			rootRef.current = root;
			const [ready, setReady] = react.useState(false);
			const [status, setStatus] = react.useState("connecting");

			react.useEffect(() => {
				loadXterm().then(() => setReady(true)).catch((error) => {
					console.error(error);
					setStatus("error");
				});
			}, []);

			const disconnect = react.useCallback(() => {
				const ws = wsRef.current;
				if (ws !== null) {
					wsRef.current = null;
					try {
						ws.onmessage = null;
						ws.onclose = null;
						ws.close();
					} catch {}
				}
				const term = termRef.current;
				if (term !== null) {
					termRef.current = null;
					fitRef.current = null;
					try {
						term.dispose();
					} catch {}
				}
			}, []);

			const connect = react.useCallback(() => {
				const container = containerRef.current;
				const cwd = rootRef.current;
				if (container === null || cwd === null) return;
				disconnect();
				setStatus("connecting");
				const FitAddon = fitAddonConstructor();
				const terminal = new window.Terminal({
					fontSize: 13,
					fontFamily: "Menlo, Monaco, 'Courier New', monospace",
					cursorBlink: true,
					scrollback: 2000,
					theme: {
						background: "#f2f2f2",
						foreground: "#1f1f1f",
						cursor: "#1f1f1f",
						cursorAccent: "#f2f2f2",
						selectionBackground: "#b6d0f0",
						black: "#000000",
						red: "#c23621",
						green: "#25bc24",
						yellow: "#adad27",
						blue: "#492ee1",
						magenta: "#d338d3",
						cyan: "#33bbc8",
						white: "#cbcccd",
						brightBlack: "#818383",
						brightRed: "#fc391f",
						brightGreen: "#31e722",
						brightYellow: "#eaec23",
						brightBlue: "#5833ff",
						brightMagenta: "#f935f8",
						brightCyan: "#14f0f0",
						brightWhite: "#e9ebeb"
					}
				});
				const fit = FitAddon !== void 0 ? new FitAddon() : null;
				if (fit !== null) terminal.loadAddon(fit);
				terminal.open(container);
				try {
					if (fit !== null) fit.fit();
				} catch {}
				termRef.current = terminal;
				fitRef.current = fit;
				const protocol = location.protocol === "https:" ? "wss:" : "ws:";
				const socket = new WebSocket(protocol + "//" + location.host + "/local/terminal/pty?cwd=" + encodeURIComponent(cwd) + "&cols=" + terminal.cols + "&rows=" + terminal.rows);
				wsRef.current = socket;
				socket.onopen = () => setStatus("ready");
				socket.onmessage = (event) => {
					try {
						terminal.write(event.data);
					} catch {}
				};
				socket.onclose = () => {
					if (wsRef.current !== socket) return;
					setStatus("closed");
					disconnect();
				};
				socket.onerror = () => {
					if (wsRef.current !== socket) return;
					setStatus("error");
				};
				terminal.onData((data) => {
					if (wsRef.current !== null && wsRef.current.readyState === WebSocket.OPEN) {
						try {
							wsRef.current.send(JSON.stringify({ type: "input", data }));
						} catch {}
					}
				});
				terminal.onResize(({ cols, rows }) => {
					if (wsRef.current !== null && wsRef.current.readyState === WebSocket.OPEN) {
						try {
							wsRef.current.send(JSON.stringify({ type: "resize", cols, rows }));
						} catch {}
					}
				});
			}, [disconnect]);

			// (Re)connect whenever the xterm runtime is ready or the root moves.
			react.useEffect(() => {
				if (!ready || root === null) return;
				connect();
				return disconnect;
			}, [ready, root, connect, disconnect]);

			// Keep the terminal fitted to the view size.
			react.useEffect(() => {
				const container = containerRef.current;
				if (container === null || typeof ResizeObserver === "undefined") return;
				const observer = new ResizeObserver(() => {
					const fit = fitRef.current;
					if (fit !== null) {
						try {
							fit.fit();
						} catch {}
					}
				});
				observer.observe(container);
				return () => observer.disconnect();
			}, []);

			if (root === null) return (0, react_jsx_runtime.jsx)("div", {
				className: "tm-root",
				children: (0, react_jsx_runtime.jsx)("div", {
					className: "tm-bar",
					children: (0, react_jsx_runtime.jsx)("span", {
						className: "tm-path",
						children: t("noWorkspace")
					})
				})
			});
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "tm-root",
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "tm-bar",
					children: [(0, react_jsx_runtime.jsx)("span", {
						className: "tm-path",
						title: root,
						children: root
					}), status === "connecting" || status === "ready" ? null : (0, react_jsx_runtime.jsx)("span", {
						className: "tm-status",
						children: t(status)
					}), (status === "closed" || status === "error") && ready ? (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "tm-btn",
						onClick: connect,
						children: t("reconnect")
					}) : null]
				}), (0, react_jsx_runtime.jsx)("div", {
					className: "tm-body",
					ref: containerRef
				})]
			});
		}
		//#endregion
				//#region logic-view
		const logicCssVar = ".lg-root{box-sizing:border-box;position:relative;height:100%;min-width:0;flex-direction:column;display:flex;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}.lg-centered{align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary);padding:24px}.lg-toolbar{box-sizing:border-box;flex:none;align-items:center;gap:8px;border-bottom:1px solid var(--dsw-alias-border-l2);padding:8px 12px;display:flex;flex-wrap:wrap}.lg-title{color:var(--dsw-alias-label-secondary);min-width:0;text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden;font-family:var(--ds-font-family-code);font-size:12px}"
			+ ".lg-btn{box-sizing:border-box;cursor:pointer;height:28px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-floating-fill);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:0 10px;font-family:inherit;font-size:12px;line-height:26px;white-space:nowrap}.lg-btn:hover{background:var(--dsw-alias-button-floating-hover)}.lg-count{color:var(--dsw-alias-label-secondary);font-size:12px;white-space:nowrap}.lg-body{box-sizing:border-box;flex:1;min-height:0;display:flex}.lg-rail{box-sizing:border-box;flex:none;width:190px;min-height:0;overflow:auto;border-right:1px solid var(--dsw-alias-border-l2);padding:6px 4px;flex-direction:column;display:flex;gap:2px}"
			+ ".lg-rail-item{box-sizing:border-box;align-items:center;gap:6px;height:28px;border-radius:6px;padding:0 8px;display:flex;cursor:pointer;white-space:nowrap;flex:none}.lg-rail-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.lg-rail-check{accent-color:var(--dsw-alias-state-business-primary);flex:none;margin:0;cursor:pointer}.lg-rail-num{box-sizing:border-box;flex:none;min-width:26px;height:18px;border-radius:5px;align-items:center;justify-content:center;padding:0 5px;display:inline-flex;font-family:var(--ds-font-family-code);font-size:11px;font-weight:700;color:#fff}.lg-rail-empty{color:var(--dsw-alias-label-tertiary);font-size:12px;padding:12px 8px}"
			+ ".lg-grid{box-sizing:border-box;flex:1;min-height:0;overflow:auto;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;align-content:start}.lg-card{box-sizing:border-box;cursor:pointer;min-width:0;min-height:172px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:12px;padding:12px 14px;flex-direction:column;gap:8px;display:flex;overflow:hidden;text-align:left;font-family:inherit}.lg-card:hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}.lg-card-hidden{opacity:.38;border-style:dashed}"
			+ ".lg-card-head{box-sizing:border-box;align-items:flex-start;gap:8px;min-width:0;display:flex}.lg-card-num{box-sizing:border-box;flex:none;min-width:30px;height:22px;border-radius:6px;align-items:center;justify-content:center;padding:0 6px;display:inline-flex;font-family:var(--ds-font-family-code);font-size:12px;font-weight:700;color:#fff;margin-top:1px}.lg-card-title{min-width:0;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all;font-size:13px;font-weight:600;line-height:19px;flex:1}"
			+ ".lg-menu-wrap{position:relative;flex:none}.lg-menu-btn{box-sizing:border-box;cursor:pointer;width:22px;height:22px;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-radius:6px;padding:0;font-size:16px;line-height:20px;text-align:center}.lg-menu-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.lg-menu{box-sizing:border-box;position:fixed;z-index:1200;min-width:168px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:6px;flex-direction:column;display:flex;gap:4px;box-shadow:0 8px 24px rgba(0,0,0,.25)}"
			+ ".lg-menu-item{box-sizing:border-box;align-items:center;gap:8px;height:28px;border-radius:6px;padding:0 8px;display:flex;font-size:12px;cursor:pointer;white-space:nowrap}.lg-menu-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.lg-menu-check{accent-color:var(--dsw-alias-state-business-primary);margin:0;cursor:pointer}.lg-menu-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.lg-palette{box-sizing:border-box;flex-direction:column;gap:6px;padding:4px 8px 6px;display:flex}.lg-palette-row{align-items:center;gap:6px;display:flex;flex-wrap:wrap}"
			+ ".lg-swatch{box-sizing:border-box;cursor:pointer;width:22px;height:22px;border-radius:50%;border:2px solid transparent;flex:none;padding:0}.lg-swatch:hover{border-color:var(--dsw-alias-border-l3)}.lg-swatch-on{border-color:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.4)}.lg-palette-clear{box-sizing:border-box;cursor:pointer;height:24px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-button-floating-fill);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:0 8px;font-size:11px;line-height:22px;white-space:nowrap}.lg-palette-clear:hover{background:var(--dsw-alias-button-floating-hover)}.lg-card-summary{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all}"
			+ ".lg-card-time{font-size:10px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;margin-top:auto;padding-top:2px}.lg-overlay{box-sizing:border-box;position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.35);align-items:center;justify-content:center;padding:32px;display:flex}.lg-dialog{box-sizing:border-box;width:min(800px,100%);max-height:100%;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;flex-direction:column;display:flex;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.3)}.lg-dialog-head{box-sizing:border-box;flex:none;align-items:center;gap:8px;border-bottom:1px solid var(--dsw-alias-border-l2);padding:10px 14px;display:flex}.lg-dialog-title{min-width:0;text-overflow:ellipsis;white-space:nowrap;flex:1;overflow:hidden;font-size:13px;font-weight:600}"
			+ ".lg-dialog-close{cursor:pointer;width:26px;height:26px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-button-floating-fill);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;flex:none;font-size:14px;line-height:24px}.lg-dialog-close:hover{background:var(--dsw-alias-button-floating-hover)}.lg-dialog-body{box-sizing:border-box;min-height:0;overflow:auto;padding:14px;flex-direction:column;gap:14px;display:flex}.lg-block{box-sizing:border-box;flex-direction:column;gap:4px;display:flex}.lg-block-label{color:var(--dsw-alias-label-tertiary);font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase}"
			+ ".lg-md{font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);word-break:break-word}.lg-md h1,.lg-md h2,.lg-md h3,.lg-md h4{margin:8px 0 4px;line-height:1.35}.lg-md h1{font-size:17px}.lg-md h2{font-size:15px}.lg-md h3{font-size:14px}.lg-md h4{font-size:13px}.lg-md p{margin:4px 0}.lg-md ul,.lg-md ol{margin:4px 0;padding-left:22px}.lg-md li{margin:2px 0}.lg-md code{background:var(--dsw-alias-bg-layer-3);border-radius:4px;padding:1px 4px;font-family:var(--ds-font-family-code);font-size:12px}.lg-md pre{background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:8px 10px;overflow:auto;margin:6px 0}.lg-md pre code{background:0 0;padding:0;font-size:12px;line-height:1.5;white-space:pre}.lg-md a{color:var(--dsw-alias-state-business-primary);text-decoration:none}.lg-md blockquote{border-left:3px solid var(--dsw-alias-border-l3);margin:4px 0;padding-left:10px;color:var(--dsw-alias-label-secondary)}.lg-md hr{border:none;border-top:1px solid var(--dsw-alias-border-l2);margin:10px 0}.lg-md img{max-width:100%;border-radius:6px}.lg-md .lg-md-table-wrap{overflow:auto;margin:6px 0}.lg-md table{border-collapse:collapse;width:100%;font-size:12px;line-height:1.5}.lg-md th,.lg-md td{border:1px solid var(--dsw-alias-border-l2);padding:5px 10px;text-align:left;vertical-align:top}.lg-md th{background:var(--dsw-alias-bg-layer-3);font-weight:600;white-space:nowrap}.lg-md tbody tr:nth-child(2n).lg-highlight-bar{box-sizing:border-box;position:absolute;z-index:2147483647;align-items:center;gap:6px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:5px 8px;display:flex;box-shadow:0 6px 20px rgba(0,0,0,.3)}.lg-highlight-bar span{color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;max-width:220px;overflow:hidden;text-overflow:ellipsis}.lg-highlight-swatch{box-sizing:border-box;cursor:pointer;width:20px;height:20px;border-radius:50%;border:2px solid transparent;flex:none;padding:0}.lg-highlight-swatch:hover{border-color:#fff}.lg-highlight-swatch-on{border-color:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.4)}.lg-rail-right{box-sizing:border-box;flex:none;width:230px;min-height:0;overflow:auto;border-left:1px solid var(--dsw-alias-border-l2);padding:8px 6px;flex-direction:column;display:flex;gap:6px}.lg-rail-right-head{color:var(--dsw-alias-label-tertiary);font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;padding:0 6px}.lg-hl-item{box-sizing:border-box;min-width:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:6px 8px;flex-direction:column;gap:4px;display:flex;cursor:pointer}.lg-hl-item:hover{background:var(--dsw-alias-interactive-bg-hover)}.lg-hl-item-head{align-items:center;gap:6px;min-width:0;display:flex}.lg-hl-dot{flex:none;width:10px;height:10px;border-radius:3px}.lg-hl-num{flex:none;font-family:var(--ds-font-family-code);font-size:11px;font-weight:700;color:var(--dsw-alias-label-secondary)}.lg-hl-text{font-size:12px;line-height:17px;color:var(--dsw-alias-label-primary);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all}.lg-hl-del{cursor:pointer;flex:none;width:18px;height:18px;color:var(--dsw-alias-label-tertiary);background:0 0;border:none;border-radius:4px;font-size:13px;line-height:16px;padding:0;margin-left:auto}.lg-hl-del:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.lg-rail-empty{color:var(--dsw-alias-label-tertiary);font-size:12px;padding:8px 6px}.lg-md mark{padding:0 1px;border-radius:3px}.lg-card-hls{box-sizing:border-box;align-items:center;gap:5px;flex-wrap:wrap;display:flex;margin-top:2px}.lg-card-hl-chip{box-sizing:border-box;max-width:100%;height:20px;border-radius:6px;align-items:center;padding:0 7px;display:inline-flex;font-size:10px;line-height:18px;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:var(--ds-font-family-code)}.lg-rail-resizer{box-sizing:border-box;flex:none;width:6px;cursor:col-resize;border-left:1px solid var(--dsw-alias-border-l2);background:transparent}.lg-rail-resizer:hover{background:var(--dsw-alias-interactive-bg-hover)}.lg-hl-paint{cursor:pointer;flex:none;width:20px;height:20px;color:var(--dsw-alias-label-tertiary);background:0 0;border:none;border-radius:4px;font-size:12px;line-height:18px;padding:0}.lg-hl-paint:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.lg-hl-palette{box-sizing:border-box;align-items:center;gap:5px;padding:2px 0 0;display:flex;flex-wrap:wrap}.lg-hl-palette .lg-swatch{width:18px;height:18px}{background:var(--dsw-alias-bg-layer-2)}"
		const logicTagId = "@dsh-local/serenity-ai/logic.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(logicTagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@dsh-local/serenity-ai";
			tag.dataset.pluginCss = logicTagId;
			tag.textContent = logicCssVar;
			document.head.appendChild(tag);
		}
		//#region locales
		const LOGIC_NS = "logic-view";
		const logicZh = {
			"view.logic": "逻辑",
			"refresh": "刷新",
			"loading": "加载中…",
			"error": "加载失败",
			"noWorkspace": "暂无工作区目录",
			"nodes": "节点",
			"question": "提问",
			"answer": "回答",
			"close": "关闭",
			"empty": "该会话还没有可展示的问答节点",
			"overview": "总览",
			"show": "显示",
			"color": "颜色",
			"clearColor": "清除颜色",
			"highlights": "标注",
			"noHighlights": "暂无标注",
			"removeHighlight": "删除标注",
			"recolor": "更换颜色"
		};
		const logicEn = {
			"view.logic": "Logic",
			"refresh": "Refresh",
			"loading": "Loading…",
			"error": "Load failed",
			"noWorkspace": "No workspace directory",
			"nodes": "nodes",
			"question": "Question",
			"answer": "Answer",
			"close": "Close",
			"empty": "This session has no Q&A nodes yet",
			"overview": "Overview",
			"show": "Show",
			"color": "Color",
			"clearColor": "Clear color",
			"highlights": "Highlights",
			"noHighlights": "No highlights yet",
			"removeHighlight": "Remove highlight",
			"recolor": "Recolor"
		};
		//#endregion
						//#region markdown
		/** Render one plain-text run, wrapping any highlight matches in <mark> (match anywhere). */
		function renderPlain(text, highlights, baseKey) {
			const out = [];
			let rest = String(text ?? "");
			let key = baseKey;
			const hls = (Array.isArray(highlights) ? highlights : []).filter((h) => h !== null && typeof h.text === "string" && h.text !== "");
			// find the earliest match among all highlights
			const findMatch = () => {
				let best = null;
				let bestIdx = -1;
				for (const h of hls) {
					const idx = rest.indexOf(h.text);
					if (idx >= 0 && (bestIdx === -1 || idx < bestIdx)) { bestIdx = idx; best = h; }
				}
				return { idx: bestIdx, h: best };
			};
			while (rest.length > 0) {
				const { idx, h } = findMatch();
				if (h !== null && idx >= 0) {
					if (idx > 0) { out.push(rest.slice(0, idx)); key += idx; rest = rest.slice(idx); }
					out.push((0, react_jsx_runtime.jsx)("mark", { style: { background: typeof h.color === "string" ? h.color : "#ffe58a", color: "inherit" }, children: h.text }, "hm" + key++));
					rest = rest.slice(h.text.length);
					continue;
				}
				out.push(rest);
				break;
			}
			return out;
		}
		/** Strip common markdown markers to get the visible plain text (for highlight matching). */
		function stripMarkdownForMatch(md) {
			return String(md ?? "")
				.replace(/```[\s\S]*?```/g, (m) => m.replace(/^```\w*\n?/, "").replace(/\n?```$/, ""))
				.replace(/`([^`]+)`/g, "$1")
				.replace(/\*\*([^*]+)\*\*/g, "$1")
				.replace(/~~([^~]+)~~/g, "$1")
				.replace(/(^|\s)\*([^*\s][^*]*)\*/g, "$1$2")
				.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
				.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
				.replace(/^\s{0,3}#{1,6}\s+/gm, "")
				.replace(/^\s*[-*+]\s+/gm, "")
				.replace(/^\s*\d+\.\s+/gm, "")
				.replace(/^>\s?/gm, "");
		}
		/**
		* Compute highlight intervals over the VISIBLE (markdown-stripped) text. Returns
		* [{ start, end, color }] in ascending order, clamped to the text length.
		*/
		function highlightRanges(visible, highlights) {
			const ranges = [];
			for (const h of highlights) {
				if (h === null || typeof h.text !== "string" || h.text === "") continue;
				const idx = visible.indexOf(h.text);
				if (idx < 0) continue;
				ranges.push({ start: idx, end: idx + h.text.length, color: typeof h.color === "string" ? h.color : "#ffe58a" });
			}
			ranges.sort((a, b) => a.start - b.start);
			// merge overlaps
			const merged = [];
			for (const r of ranges) {
				const last = merged[merged.length - 1];
				if (last !== void 0 && r.start < last.end) { if (r.end > last.end) last.end = r.end; continue; }
				merged.push({ ...r });
			}
			return merged;
		}
		/** Render visible text with highlight marks by character ranges. */
		function renderRanged(visible, ranges, baseKey) {
			const out = [];
			let key = baseKey;
			let pos = 0;
			for (const r of ranges) {
				if (r.start > pos) { out.push(visible.slice(pos, r.start)); key += r.start - pos; pos = r.start; }
				out.push((0, react_jsx_runtime.jsx)("mark", { style: { background: r.color, color: "inherit" }, children: visible.slice(r.start, r.end) }, "rm" + key++));
				pos = r.end;
			}
			if (pos < visible.length) out.push(visible.slice(pos));
			return out;
		}
		/**
		* Inline markdown renderer that keeps format tags AND highlight marks together:
		* 1. tokenize into runs (code/bold/italic/strike/link/image/plain), each with its visible text
		* 2. concatenate run text into one visible string, compute highlight ranges on it
		* 3. render each run, wrapping the overlapping span in <mark> INSIDE the format element
		*    (so bold stays bold while highlighted).
		*/
		function renderInline(text, highlights) {
			const hls = Array.isArray(highlights) ? highlights : [];
			// ---- 1. tokenize ----
			const runs = [];
			let rest = String(text ?? "");
			while (rest.length > 0) {
				const code = rest.match(/^`([^`]+)`/);
				if (code !== null) { runs.push({ kind: "code", text: code[1] }); rest = rest.slice(code[0].length); continue; }
				const bold = rest.match(/^\*\*([^*]+)\*\*/);
				if (bold !== null) { runs.push({ kind: "strong", text: bold[1] }); rest = rest.slice(bold[0].length); continue; }
				const strike = rest.match(/^~~([^~]+)~~/);
				if (strike !== null) { runs.push({ kind: "del", text: strike[1] }); rest = rest.slice(strike[0].length); continue; }
				const italic = rest.match(/^\*([^*]+)\*/);
				if (italic !== null) { runs.push({ kind: "em", text: italic[1] }); rest = rest.slice(italic[0].length); continue; }
				const image = rest.match(/^!\[([^\]]*)\]\(([^)\s]+)\)/);
				if (image !== null) { runs.push({ kind: "image", text: image[1] || "image", src: image[2] }); rest = rest.slice(image[0].length); continue; }
				const link = rest.match(/^\[([^\]]+)\]\(([^)\s]+)\)/);
				if (link !== null) { runs.push({ kind: "link", text: link[1], href: link[2] }); rest = rest.slice(link[0].length); continue; }
				const plainMatch = rest.match(/^(?:(?!`|\*\*|~~|\*|!\[|\[).)+/);
				const plain = plainMatch !== null ? plainMatch[0] : rest[0];
				runs.push({ kind: "plain", text: plain });
				rest = rest.slice(plain.length);
			}
			// ---- 2. visible text + highlight ranges ----
			const visible = runs.map((r) => r.text).join("");
			const ranges = hls.length > 0 ? highlightRanges(visible, hls) : [];
			// ---- 3. render runs with marks ----
			const out = [];
			let key = 0;
			let pos = 0;
			for (const run of runs) {
				const start = pos;
				const end = pos + run.text.length;
				pos = end;
				const overlapping = ranges.filter((r) => r.start < end && r.end > start);
				let children;
				if (overlapping.length === 0) {
					children = run.text;
				} else {
					const parts = [];
					let cursor = 0;
					for (const r of overlapping) {
						const s = Math.max(r.start, start) - start;
						const e = Math.min(r.end, end) - start;
						if (s > cursor) { parts.push(run.text.slice(cursor, s)); cursor = s; }
						parts.push((0, react_jsx_runtime.jsx)("mark", { style: { background: r.color, color: "inherit" }, children: run.text.slice(s, e) }, "rm" + key++));
						cursor = e;
					}
					if (cursor < run.text.length) parts.push(run.text.slice(cursor));
					children = parts;
				}
				switch (run.kind) {
					case "code": out.push((0, react_jsx_runtime.jsx)("code", { children }, "c" + key++)); break;
					case "strong": out.push((0, react_jsx_runtime.jsx)("strong", { children }, "b" + key++)); break;
					case "del": out.push((0, react_jsx_runtime.jsx)("del", { children }, "s" + key++)); break;
					case "em": out.push((0, react_jsx_runtime.jsx)("em", { children }, "i" + key++)); break;
					case "image": out.push((0, react_jsx_runtime.jsx)("img", { src: run.src, alt: run.text, style: { maxWidth: "100%" } }, "m" + key++)); break;
					case "link": out.push((0, react_jsx_runtime.jsx)("a", { href: run.href, target: "_blank", rel: "noopener noreferrer", children }, "l" + key++)); break;
					default: {
						if (Array.isArray(children)) out.push(...children);
						else out.push(children);
					}
				}
			}
			return out;
		}
/** Split a table row: strip leading/trailing pipes and split on unescaped pipes. */
		function splitTableRow(line) {
			const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
			const cells = [];
			let current = "";
			for (let i = 0; i < trimmed.length; i++) {
				const ch = trimmed[i];
				if (ch === "\\" && i + 1 < trimmed.length) { current += trimmed[i + 1]; i++; continue; }
				if (ch === "|") { cells.push(current.trim()); current = ""; continue; }
				current += ch;
			}
			cells.push(current.trim());
			return cells;
		}
		/** Render markdown text into blocks: tables, code, headings, lists, quotes, hr, paragraphs. */
		function MarkdownView({ text, highlights }) {
			const hls = Array.isArray(highlights) ? highlights : [];
			const lines = String(text ?? "").split("\n");
			const blocks = [];
			let i = 0;
			let key = 0;
			while (i < lines.length) {
				const line = lines[i];
				// table: | a | b | followed by |---|---| separator
				if (line.trim().startsWith("|") && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes("-")) {
					const headerCells = splitTableRow(line);
					const alignRow = lines[i + 1].trim();
					const alignCells = splitTableRow(alignRow).map((cell) => {
						const left = cell.startsWith(":");
						const right = cell.endsWith(":");
						return left && right ? "center" : right ? "right" : left ? "left" : null;
					});
					const rows = [];
					i += 2;
					while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(splitTableRow(lines[i])); i++; }
					const table = (0, react_jsx_runtime.jsxs)("table", {
						children: [(0, react_jsx_runtime.jsxs)("thead", {
							children: [(0, react_jsx_runtime.jsx)("tr", {
								children: headerCells.map((cell, idx) => (0, react_jsx_runtime.jsx)("th", { style: alignCells[idx] ? { textAlign: alignCells[idx] } : void 0, children: renderInline(cell, hls) }, "th" + key + "-" + idx))
							})]
						}), (0, react_jsx_runtime.jsx)("tbody", {
							children: rows.map((row, ridx) => (0, react_jsx_runtime.jsx)("tr", {
								children: row.map((cell, cidx) => (0, react_jsx_runtime.jsx)("td", { style: alignCells[cidx] ? { textAlign: alignCells[cidx] } : void 0, children: renderInline(cell, hls) }, "td" + key + "-" + ridx + "-" + cidx))
							}, "tr" + key + "-" + ridx))
						})]
					}, "tbl" + key++);
					blocks.push((0, react_jsx_runtime.jsx)("div", { className: "lg-md-table-wrap", children: table }, "tw" + key++));
					continue;
				}
				const fence = line.match(/^```(\w*)\s*$/);
				if (fence !== null) {
					const codeLines = [];
					i++;
					while (i < lines.length && !/^```\s*$/.test(lines[i])) { codeLines.push(lines[i]); i++; }
					i++;
					blocks.push((0, react_jsx_runtime.jsx)("pre", { children: (0, react_jsx_runtime.jsx)("code", { children: codeLines.join("\n") }) }, "f" + key++));
					continue;
				}
				const heading = line.match(/^(#{1,4})\s+(.*)$/);
				if (heading !== null) {
					const level = heading[1].length;
					const tag = level === 1 ? "h1" : level === 2 ? "h2" : level === 3 ? "h3" : "h4";
					blocks.push((0, react_jsx_runtime.jsx)(tag, { children: renderInline(heading[2], hls) }, "h" + key++));
					i++;
					continue;
				}
				if (/^\s*([-*_])\s*\1\s*\1\s*$/.test(line)) { blocks.push((0, react_jsx_runtime.jsx)("hr", {}, "r" + key++)); i++; continue; }
				const list = line.match(/^(\s*)[-*+]\s+(.*)$/);
				if (list !== null) {
					const items = [{ indent: list[1].length, text: list[2] }];
					i++;
					while (i < lines.length) { const m = lines[i].match(/^(\s*)[-*+]\s+(.*)$/); if (m === null) break; items.push({ indent: m[1].length, text: m[2] }); i++; }
					const renderItem = (item) => (0, react_jsx_runtime.jsx)("li", { children: renderInline(item.text, hls) }, "ui" + key++);
					blocks.push((0, react_jsx_runtime.jsx)("ul", { children: items.map(renderItem) }, "ul" + key++));
					continue;
				}
				const ordered = line.match(/^(\s*)\d+\.\s+(.*)$/);
				if (ordered !== null) {
					const items = [ordered[2]];
					i++;
					while (i < lines.length) { const m = lines[i].match(/^\s*\d+\.\s+(.*)$/); if (m === null) break; items.push(m[1]); i++; }
					blocks.push((0, react_jsx_runtime.jsx)("ol", { children: items.map((item, idx) => (0, react_jsx_runtime.jsx)("li", { children: renderInline(item, hls) }, "ol" + key++ + "-" + idx)) }, "ol" + key++));
					continue;
				}
				const quote = line.match(/^>\s?(.*)$/);
				if (quote !== null) {
					const qlines = [quote[1]];
					i++;
					while (i < lines.length) { const m = lines[i].match(/^>\s?(.*)$/); if (m === null) break; qlines.push(m[1]); i++; }
					blocks.push((0, react_jsx_runtime.jsx)("blockquote", { children: qlines.map((q) => renderInline(q, hls)) }, "q" + key++));
					continue;
				}
				if (line.trim() === "") { i++; continue; }
				const para = [line];
				i++;
				while (i < lines.length && lines[i].trim() !== "" && !/^```/.test(lines[i]) && !/^#{1,4}\s/.test(lines[i]) && !/^\s*[-*+]\s/.test(lines[i]) && !/^\s*\d+\.\s/.test(lines[i]) && !/^>\s/.test(lines[i]) && !lines[i].trim().startsWith("|")) { para.push(lines[i]); i++; }
				blocks.push((0, react_jsx_runtime.jsx)("p", { children: renderInline(para.join(" "), hls) }, "p" + key++));
			}
			return (0, react_jsx_runtime.jsx)("div", { className: "lg-md", children: blocks });
		}
		//#endregion
//#region logic-view-component
		/** Preset colors for node classification. */
		const LOGIC_PALETTE = ["#5b8cff", "#8a5cff", "#e05c8a", "#e8962c", "#3fb56b", "#2bb6b0", "#b45ce0", "#d94f4f"];
		const LOGIC_DEFAULT_COLOR = "#5b8cff";
		/** Highlighter (marker) colors offered in the floating selection toolbar. */
		const LOGIC_HIGHLIGHT_COLORS = ["#ffe58a", "#b3f0a2", "#a8d8ff", "#ffb3c6", "#e3c9ff", "#ffd1a8"];
		/** Format an epoch-ms timestamp as YYYY-MM-DD HH:MM. */
		function formatTime(ms) {
			if (!Number.isFinite(ms) || ms <= 0) return "";
			const date = new Date(ms);
			const pad = (n) => String(n).padStart(2, "0");
			return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) + " " + pad(date.getHours()) + ":" + pad(date.getMinutes());
		}
		/** Dropdown menu: show/hide toggle + color palette. Fixed to the viewport. */
		function NodeMenu({ node, color, visible, onVisible, onColor, onClose, t, left, top }) {
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "lg-menu",
				style: { left, top },
				onClick: (event) => event.stopPropagation(),
				children: [(0, react_jsx_runtime.jsxs)("label", {
					className: "lg-menu-item",
					children: [(0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "lg-menu-check",
						checked: visible,
						onChange: (event) => onVisible(event.target.checked)
					}), (0, react_jsx_runtime.jsx)("span", { className: "lg-menu-label", children: t("show") })]
				}), (0, react_jsx_runtime.jsxs)("div", {
					className: "lg-palette",
					children: [(0, react_jsx_runtime.jsx)("span", { className: "lg-menu-label", children: t("color") }), (0, react_jsx_runtime.jsxs)("div", {
						className: "lg-palette-row",
						children: [LOGIC_PALETTE.map((sw) => (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "lg-swatch" + (color === sw ? " lg-swatch-on" : ""),
							style: { background: sw },
							"aria-label": sw,
							onClick: () => onColor(sw)
						}, "sw" + sw)), (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "lg-palette-clear",
						onClick: () => onColor(null),
						children: t("clearColor")
					})]
					})]
				})]
			});
		}
		/**
		* Native-DOM highlight bar mounted directly to <body> (fixed, viewport coords).
		* Avoids React portals and container-relative positioning entirely - the only
		* approach verified to survive DSH's DOM structure (body child + position:fixed
		* positions correctly, per CDP probe).
		*/
		function createHighlightBar(onPick) {
			const bar = document.createElement("div");
			bar.className = "lg-highlight-bar";
			bar.setAttribute("data-testid", "lg-highlight-bar");
			bar.style.cssText = "position:fixed;z-index:2147483647;display:none;left:0;top:0;align-items:center;gap:5px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:5px 7px;box-shadow:0 6px 20px rgba(0,0,0,.3)";
			for (const color of LOGIC_HIGHLIGHT_COLORS) {
				const swatch = document.createElement("button");
				swatch.type = "button";
				swatch.className = "lg-highlight-swatch";
				swatch.style.cssText = "width:20px;height:20px;border-radius:50%;border:2px solid transparent;cursor:pointer;flex:none;padding:0;background:" + color;
				swatch.title = color;
				swatch.addEventListener("mousedown", (event) => {
					event.preventDefault();
					event.stopPropagation();
					onPick(color);
				});
				bar.appendChild(swatch);
			}
			return bar;
		}
		/** Right rail: the session's highlight annotations as list blocks (recolor + remove). */
		function HighlightRail({ highlights, nodes, onJump, onRemove, onRecolor, t, width }) {
			const [openId, setOpenId] = react.useState(null);
			const empty = (0, react_jsx_runtime.jsx)("div", { className: "lg-rail-right", style: typeof width === "number" ? { width } : void 0, children: [(0, react_jsx_runtime.jsx)("div", { className: "lg-rail-right-head", children: t("highlights") }), (0, react_jsx_runtime.jsx)("div", { className: "lg-rail-empty", children: t("noHighlights") })] });
			if (highlights.length === 0) return empty;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: "lg-rail-right",
				style: typeof width === "number" ? { width } : void 0,
				children: [(0, react_jsx_runtime.jsx)("div", { className: "lg-rail-right-head", children: t("highlights") + " (" + highlights.length + ")" }), highlights.map((hl) => {
					const node = nodes.find((n) => n.id === hl.nodeId);
					const num = node !== void 0 ? String(nodes.indexOf(node) + 1) : "?";
					const open = openId === hl.id;
					return (0, react_jsx_runtime.jsxs)("div", {
						className: "lg-hl-item",
						key: hl.id,
						title: hl.text,
						onClick: () => onJump(hl),
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: "lg-hl-item-head",
							children: [(0, react_jsx_runtime.jsx)("span", { className: "lg-hl-dot", style: { background: hl.color } }), (0, react_jsx_runtime.jsx)("span", { className: "lg-hl-num", children: "#" + num }), (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "lg-hl-paint",
								"aria-label": t("recolor"),
								onClick: (event) => { event.stopPropagation(); setOpenId(open ? null : hl.id); },
								children: "🎨"
							}), (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "lg-hl-del",
								"aria-label": t("removeHighlight"),
								onClick: (event) => { event.stopPropagation(); onRemove(hl); },
								children: "×"
							})]
						}), (0, react_jsx_runtime.jsx)("span", { className: "lg-hl-text", children: hl.text }), open ? (0, react_jsx_runtime.jsxs)("div", {
							className: "lg-hl-palette",
							onClick: (event) => event.stopPropagation(),
							children: [LOGIC_HIGHLIGHT_COLORS.map((color) => (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "lg-swatch" + (hl.color === color ? " lg-swatch-on" : ""),
								style: { background: color },
								"aria-label": color,
								onClick: () => { onRecolor(hl, color); setOpenId(null); }
							}, "rc" + color))]
						}) : null]
					});
				})]
			});
		}
		/**
		* Logic view: fold the selected session's Q&A nodes into a dense card
		* grid with an overview rail. Cards carry a colored index badge and a
		* 3-dot menu (show/hide + color); the rail checkbox mirrors visibility.
		* Clicking a card opens an overlay with markdown-rendered Q&A.
		*/
		function LogicView({ sessionId, sessions, workspaces, locale }) {
			const t = locale.bind(LOGIC_NS);
			const sessionsSnapshot = react.useSyncExternalStore(sessions.list.subscribe, sessions.list.getSnapshot);
			const workspacesSnapshot = react.useSyncExternalStore(workspaces.list.subscribe, workspaces.list.getSnapshot);
			const selectedSessionId = sessionsSnapshot.current ?? sessionId;
			const cwd = selectedSessionId === void 0 ? void 0 : sessionsSnapshot.byId[selectedSessionId]?.cwd;
			const workspacePath = selectedSessionId === void 0 ? void 0 : (workspacesSnapshot.items ?? []).find((workspace) => workspace.sessionIds.includes(selectedSessionId))?.path;
			const root = typeof workspacePath === "string" && workspacePath !== "" ? workspacePath : typeof cwd === "string" && cwd !== "" ? cwd : null;

			const [state, setState] = react.useState({ status: "idle", nodes: [] });
			const [selected, setSelected] = react.useState(null);
			const [refreshTick, setRefreshTick] = react.useState(0);
			const [menuFor, setMenuFor] = react.useState(null);
			/** node id -> visible; default true. */
			const [visible, setVisible] = react.useState(() => new Map());
			/** node id -> color; default LOGIC_DEFAULT_COLOR. */
			const [colors, setColors] = react.useState(() => new Map());
			/** Persist visibility + colors per session across re-renders (session-scoped). */
			const sessionKey = "serenity-logic:" + (selectedSessionId ?? "none");
			react.useEffect(() => {
				try {
					const raw = window.localStorage.getItem(sessionKey);
					if (raw !== null) {
						const parsed = JSON.parse(raw);
						setVisible(new Map(Object.entries(parsed.visible ?? {})));
						setColors(new Map(Object.entries(parsed.colors ?? {})));
					} else {
						setVisible(new Map());
						setColors(new Map());
					}
				} catch {}
			}, [sessionKey]);
			react.useEffect(() => {
				try {
					window.localStorage.setItem(sessionKey, JSON.stringify({
						visible: Object.fromEntries(visible),
						colors: Object.fromEntries(colors)
					}));
				} catch {}
			}, [sessionKey, visible, colors]);

			/** Highlight annotations for this session: loaded from host, persisted server-side. */
			const [highlights, setHighlights] = react.useState([]);
			/** Floating highlight bar over a text selection: { text, field, nodeId, left, top } or null. */
			const [hlBar, setHlBar] = react.useState(null);
			/** Syncs state + ref immediately (no race between setHlBar and the native bar's click handler). */
			const hlBarStateRef = react.useRef(null);
			const updateHlBar = react.useCallback((value) => {
				hlBarStateRef.current = value;
				setHlBar(value);
			}, []);
			/** Native-DOM highlight bar mounted to <body> (fixed, viewport coords - immune to containers/masks). */
			const highlightBarRef = react.useRef(null);
			react.useEffect(() => {
				if (typeof document === "undefined" || document.body === null) return;
				try {
					const bar = createHighlightBar((color) => {
						try {
							if (hlBarRef.current !== null) hlBarRef.current(color);
						} catch (error) { console.error("[serenity-highlight] pick error", error); }
						updateHlBar(null);
					});
					highlightBarRef.current = bar;
					document.body.appendChild(bar);
				} catch (error) {
					console.error("[serenity-highlight] native bar mount failed", error);
				}
				return () => {
					const bar = highlightBarRef.current;
					if (bar !== null && bar.parentNode !== null) bar.parentNode.removeChild(bar);
					if (highlightBarRef.current !== null) highlightBarRef.current = null;
				};
			}, []);
			react.useEffect(() => {
				const bar = highlightBarRef.current;
				if (bar === null) return;
				if (hlBar === null) { bar.style.display = "none"; return; }
				bar.style.display = "flex";
				bar.style.left = Math.round(hlBar.left) + "px";
				bar.style.top = Math.round(hlBar.top) + "px";
			}, [hlBar]);
			/** Load highlights when the session changes. */
			react.useEffect(() => {
				if (selectedSessionId === void 0) { setHighlights([]); return; }
				let cancelled = false;
				const controller = new AbortController();
				fetch("/local/logic-view/highlights?sessionId=" + encodeURIComponent(selectedSessionId), { signal: controller.signal })
					.then((response) => response.ok ? response.json() : { highlights: [] })
					.then((data) => { if (!cancelled) setHighlights(Array.isArray(data.highlights) ? data.highlights : []); })
					.catch(() => { if (!cancelled) setHighlights([]); });
				return () => { cancelled = true; controller.abort(); };
			}, [selectedSessionId]);
			/** Persist one highlight change (add or remove) to the host and update local state. */
			const mutateHighlight = react.useCallback((action, highlight) => {
				if (selectedSessionId === void 0) return;
				fetch("/local/logic-view/highlights?sessionId=" + encodeURIComponent(selectedSessionId), {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({ action, highlight })
				})
					.then((response) => response.ok ? response.json() : null)
					.then((data) => { if (data !== null) setHighlights(Array.isArray(data.highlights) ? data.highlights : []); })
					.catch(() => {});
			}, [selectedSessionId]);
			/** Latest addHighlight, kept in a ref so the native bar can call it without stale closures. */
			const hlBarRef = react.useRef(null);
			/** Add a highlight from the floating bar (stable; reads the latest hlBar via ref - no race). */
			const addHighlight = react.useCallback((color) => {
				const current = hlBarStateRef.current;
				if (current === null) return;
				const text = (current.text ?? "").trim();
				if (text === "") { updateHlBar(null); return; }
				mutateHighlight("add", {
					nodeId: current.nodeId,
					field: current.field ?? "answer",
					text,
					color,
					createdAt: Date.now()
				});
				updateHlBar(null);
				if (typeof window.getSelection === "function") { try { window.getSelection().removeAllRanges(); } catch {} }
			}, [mutateHighlight]);
			hlBarRef.current = addHighlight;
			/** Remove one highlight by id. */
			const removeHighlight = react.useCallback((hl) => mutateHighlight("remove", { id: hl.id }), [mutateHighlight]);
			/** Recolor one highlight (host "add" dedupes by id). */
			const recolorHighlight = react.useCallback((hl, color) => {
				mutateHighlight("add", { ...hl, color });
			}, [mutateHighlight]);
			/** Jump from the rail to a node's dialog. */
			const jumpToHighlight = react.useCallback((hl) => {
				const node = state.nodes.find((n) => n.id === hl.nodeId);
				if (node !== void 0) { setSelected(node); setMenuFor(null); }
			}, [state.nodes]);
			/** Right rail width (px), adjustable via the drag handle; persisted per session. */
			const [railWidth, setRailWidth] = react.useState(230);
			react.useEffect(() => {
				try {
					const raw = window.localStorage.getItem("serenity-logic-rail-width");
					if (raw !== null) { const n = Number(raw); if (Number.isFinite(n) && n >= 140 && n <= 420) setRailWidth(n); }
				} catch {}
			}, []);
			react.useEffect(() => {
				try { window.localStorage.setItem("serenity-logic-rail-width", String(railWidth)); } catch {}
			}, [railWidth]);
			/** Drag the right rail's left edge to resize. */
			const railDragRef = react.useRef(null);
			const startRailResize = react.useCallback((event) => {
				event.preventDefault();
				const startX = event.clientX;
				const startWidth = railWidth;
				const onMove = (moveEvent) => {
					const delta = startX - moveEvent.clientX;
					setRailWidth(Math.max(140, Math.min(420, startWidth + delta)));
				};
				const onUp = () => {
					window.removeEventListener("mousemove", onMove);
					window.removeEventListener("mouseup", onUp);
					railDragRef.current = null;
				};
				railDragRef.current = { onMove, onUp };
				window.addEventListener("mousemove", onMove);
				window.addEventListener("mouseup", onUp);
			}, [railWidth]);
			/** Track text selection (cards + dialog) for the highlight bar. */
			const viewRootRef = react.useRef(null);
			react.useEffect(() => {
				const computeBar = (cursorX, cursorY) => {
					if (typeof window.getSelection !== "function") return null;
					const selection = window.getSelection();
					if (selection === null || selection.isCollapsed) return null;
					const text = selection.toString();
					if (text.trim() === "") return null;
					let anchor = null;
					if (selection.anchorNode !== null) anchor = selection.anchorNode.nodeType === 1 ? selection.anchorNode : selection.anchorNode.parentElement;
					if (anchor === null) return null;
					const hasRoot = anchor.closest(".lg-root") !== null;
					const hasDialog = anchor.closest(".lg-dialog") !== null;
					if (!hasRoot && !hasDialog) return null;
					const nodeEl = anchor.closest("[data-node-id]");
					if (nodeEl === null) return null;
					const nodeId = nodeEl.getAttribute("data-node-id");
					let field = "answer";
					const block = anchor.closest(".lg-block");
					if (block !== null) {
						const label = block.querySelector(".lg-block-label");
						if (label !== null && (label.textContent ?? "").toLowerCase().includes("question")) field = "question";
					}
					const barWidth = 300;
					const barHeight = 36;
					// position: cursor (mouseup) is the selection end; fall back to the selection rect
					let vpLeft = 0;
					let vpTop = 0;
					if (typeof cursorX === "number" && typeof cursorY === "number") {
						vpLeft = cursorX + 8;
						vpTop = cursorY + 10;
					} else if (selection.rangeCount > 0) {
						try {
							const rect = selection.getRangeAt(0).getBoundingClientRect();
							if (rect.width > 0 || rect.height > 0) {
								vpLeft = rect.right - barWidth;
								vpTop = rect.bottom + 8;
							}
						} catch {}
					}
					if (vpLeft === 0 && vpTop === 0) {
						const r = anchor.getBoundingClientRect();
						vpLeft = r.right - barWidth;
						vpTop = r.bottom + 8;
					}
					vpLeft = Math.max(8, Math.min(vpLeft, window.innerWidth - barWidth - 8));
					vpTop = Math.max(8, Math.min(vpTop, window.innerHeight - barHeight - 8));
					// native bar is position:fixed on <body> - viewport coords are used directly
					return { text, field, nodeId, left: vpLeft, top: vpTop };
				};
				// mouseup: authoritative show at the cursor (selection end)
				const onMouseUp = (event) => {
					const bar = computeBar(event.clientX, event.clientY);
					if (bar !== null) updateHlBar(bar);
					else updateHlBar(null);
				};
				// selectionchange: while dragging, update position; do NOT hide mid-drag
				const onSelectionChange = () => {
					const bar = computeBar();
					if (bar !== null) updateHlBar(bar);
				};
				// hide only when clicking OUTSIDE the logic view (not on the bar, cards, dialog, or rail)
				const onDown = (event) => {
					if (event.target instanceof Element) {
						const t = event.target;
						if (t.closest(".lg-highlight-bar") !== null) return;
						if (t.closest(".lg-root") !== null) return;
						if (t.closest(".lg-dialog") !== null) return;
						if (t.closest(".lg-rail-right") !== null) return;
					}
					updateHlBar(null);
				};
				const onKey = (event) => { if (event.key === "Escape") updateHlBar(null); };
				window.addEventListener("mouseup", onMouseUp);
				document.addEventListener("selectionchange", onSelectionChange);
				document.addEventListener("mousedown", onDown);
				window.addEventListener("keydown", onKey);
				return () => {
					window.removeEventListener("mouseup", onMouseUp);
					document.removeEventListener("selectionchange", onSelectionChange);
					document.removeEventListener("mousedown", onDown);
					window.removeEventListener("keydown", onKey);
				};
			}, []);

			/** Load nodes with client-side caching: switching sessions reuses cached data; refresh forces a re-fetch. */
			const cacheRef = react.useRef(new Map());
			react.useEffect(() => {
				if (selectedSessionId === void 0) {
					setState({ status: "idle", nodes: [] });
					return;
				}
				const cached = cacheRef.current.get(selectedSessionId);
				if (cached !== void 0 && refreshTick === 0) {
					setState({ status: "ready", nodes: cached });
					return;
				}
				let cancelled = false;
				const controller = new AbortController();
				setState({ status: "loading", nodes: [] });
				const url = "/local/logic-view/session?sessionId=" + encodeURIComponent(selectedSessionId) + "&limit=500" + (refreshTick > 0 ? "&refresh=1" : "");
				fetch(url, { signal: controller.signal })
					.then((response) => {
						if (!response.ok) {
							let message = "HTTP " + response.status;
							try {
								return response.json().then((body) => {
									if (body && body.error && typeof body.error.message === "string") message = body.error.message;
									throw new Error(message);
								});
							} catch (error) {
								throw error instanceof Error ? error : new Error(message);
							}
						}
						return response.json();
					})
					.then((data) => {
						if (cancelled) return;
						const nodes = Array.isArray(data.nodes) ? data.nodes : [];
						cacheRef.current.set(selectedSessionId, nodes);
						setState({ status: "ready", nodes });
					})
					.catch((error) => {
						if (cancelled || error.name === "AbortError") return;
						setState({ status: "error", nodes: [], error: error.message });
					});
				return () => {
					cancelled = true;
					controller.abort();
				};
			}, [selectedSessionId, refreshTick]);

			react.useEffect(() => {
				const onKey = (event) => {
					if (event.key === "Escape") { setSelected(null); setMenuFor(null); }
				};
				const onDown = (event) => {
					if (menuFor === null) return;
					const target = event.target;
					if (target instanceof Element && target.closest(".lg-menu") !== null) return;
					setMenuFor(null);
				};
				const onScroll = () => setMenuFor(null);
				if (selected !== null) window.addEventListener("keydown", onKey);
				if (menuFor !== null) {
					window.addEventListener("keydown", onKey);
					window.addEventListener("mousedown", onDown);
					window.addEventListener("scroll", onScroll, true);
				}
				return () => {
					window.removeEventListener("keydown", onKey);
					window.removeEventListener("mousedown", onDown);
					window.removeEventListener("scroll", onScroll, true);
				};
			}, [selected, menuFor]);

			const toggleVisible = react.useCallback((id, value) => {
				setVisible((map) => { const next = new Map(map); next.set(id, value); return next; });
			}, []);
			const setColor = react.useCallback((id, color) => {
				setColors((map) => { const next = new Map(map); if (color === null) next.delete(id); else next.set(id, color); return next; });
			}, []);
			const isVisible = react.useCallback((id) => visible.get(id) !== false, [visible]);
			const colorOf = react.useCallback((id) => colors.get(id) ?? LOGIC_DEFAULT_COLOR, [colors]);

			if (root === null && selectedSessionId === void 0) {
				return (0, react_jsx_runtime.jsx)("div", {
					className: "lg-root lg-centered",
					children: t("noWorkspace")
				});
			}
			const visibleNodes = state.nodes.filter((node) => isVisible(node.id));
			const base = (0, react_jsx_runtime.jsxs)("div", {
				className: "lg-root",
				ref: viewRootRef,
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "lg-toolbar",
					children: [(0, react_jsx_runtime.jsx)("span", {
						className: "lg-title",
						title: root ?? "",
						children: selectedSessionId !== void 0 ? selectedSessionId : t("noWorkspace")
					}), state.status === "ready" ? (0, react_jsx_runtime.jsx)("span", {
						className: "lg-count",
						children: state.nodes.length + " " + t("nodes") + " · " + visibleNodes.length + " " + t("show")
					}) : null, (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "lg-btn",
						onClick: () => setRefreshTick((value) => value + 1),
						children: t("refresh")
					})]
				}), state.status === "loading" ? (0, react_jsx_runtime.jsx)("div", {
					className: "lg-root lg-centered",
					children: t("loading")
				}) : state.status === "error" ? (0, react_jsx_runtime.jsx)("div", {
					className: "lg-root lg-centered",
					children: t("error") + ": " + state.error
				}) : state.nodes.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
					className: "lg-root lg-centered",
					children: t("empty")
				}) : (0, react_jsx_runtime.jsxs)("div", {
					className: "lg-body",
					children: [(0, react_jsx_runtime.jsxs)("div", {
						className: "lg-rail",
						children: [state.nodes.map((node, index) => (0, react_jsx_runtime.jsxs)("label", {
							className: "lg-rail-item",
							key: node.id,
							title: node.title,
							children: [(0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "lg-rail-check",
								checked: isVisible(node.id),
								onChange: (event) => toggleVisible(node.id, event.target.checked)
							}), (0, react_jsx_runtime.jsx)("span", {
								className: "lg-rail-num",
								style: { background: colorOf(node.id) },
								children: index + 1
							})]
						}))]
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: "lg-grid",
						children: [state.nodes.map((node, index) => {
							const nodeVisible = isVisible(node.id);
							const nodeColor = colorOf(node.id);
							return (0, react_jsx_runtime.jsxs)("div", {
								className: "lg-card" + (nodeVisible ? "" : " lg-card-hidden"),
								key: node.id,
								"data-node-id": node.id,
								onClick: () => {
									// text selection (drag) must not open the dialog - the highlight bar takes over
									const sel = typeof window.getSelection === "function" ? window.getSelection() : null;
									if (sel !== null && !sel.isCollapsed && sel.toString().trim() !== "") return;
									setSelected(node); setMenuFor(null);
								},
								children: [(0, react_jsx_runtime.jsxs)("div", {
									className: "lg-card-head",
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: "lg-card-num",
										style: { background: nodeColor },
										children: index + 1
									}), (0, react_jsx_runtime.jsx)("span", {
										className: "lg-card-title",
										children: node.title
									}), (0, react_jsx_runtime.jsxs)("div", {
										className: "lg-menu-wrap",
										onClick: (event) => event.stopPropagation(),
										children: [(0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "lg-menu-btn",
											"aria-label": "menu",
											onClick: (event) => {
											event.stopPropagation();
											if (menuFor !== null && menuFor.id === node.id) { setMenuFor(null); return; }
											const rect = event.currentTarget.getBoundingClientRect();
											const menuWidth = 168;
											const left = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8));
											const top = rect.bottom + 4;
											setMenuFor({ id: node.id, left, top });
										},
											children: "⋮"
										}), menuFor !== null && menuFor.id === node.id ? (0, react_jsx_runtime.jsx)(NodeMenu, {
											node,
											color: nodeColor,
											visible: nodeVisible,
											onVisible: (value) => toggleVisible(node.id, value),
											onColor: (value) => setColor(node.id, value),
											onClose: () => setMenuFor(null),
											t,
											left: menuFor.left,
											top: menuFor.top
										}) : null]
									})]
								}), node.summary !== "" ? (0, react_jsx_runtime.jsx)("span", {
									className: "lg-card-summary",
									children: renderPlain(node.summary, highlights.filter((hl) => hl.nodeId === node.id), 0)
								}) : null, (() => {
									const nodeHls = highlights.filter((hl) => hl.nodeId === node.id);
									if (nodeHls.length === 0) return null;
									// chips for highlights whose text is NOT already visible in the summary
									const unseen = nodeHls.filter((hl) => !node.summary.includes(hl.text));
									if (unseen.length === 0) return null;
									return (0, react_jsx_runtime.jsx)("div", {
										className: "lg-card-hls",
										children: unseen.map((hl) => (0, react_jsx_runtime.jsx)("span", {
											className: "lg-card-hl-chip",
											style: { background: typeof hl.color === "string" ? hl.color : "#ffe58a" },
											title: hl.text,
											children: (hl.text ?? "").length > 18 ? (hl.text ?? "").slice(0, 18) + "…" : hl.text
										}, hl.id))
									});
								})(), (0, react_jsx_runtime.jsx)("span", {
									className: "lg-card-time",
									children: formatTime(node.time)
								})]
							});
						})]
					}), (0, react_jsx_runtime.jsxs)(react.Fragment, {
						children: [(0, react_jsx_runtime.jsx)("div", {
							className: "lg-rail-resizer",
							onMouseDown: startRailResize
						}), (0, react_jsx_runtime.jsx)(HighlightRail, {
							highlights: highlights,
							nodes: state.nodes,
							onJump: jumpToHighlight,
							onRemove: removeHighlight,
							onRecolor: recolorHighlight,
							width: railWidth,
							t
						})]
					})]
				})]
			});

			const dialog = selected !== null ? (0, react_jsx_runtime.jsxs)("div", {
				className: "lg-overlay",
				"data-node-id": selected.id,
				onClick: () => setSelected(null),
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: "lg-dialog",
					onClick: (event) => event.stopPropagation(),
					children: [(0, react_jsx_runtime.jsxs)("div", {
						className: "lg-dialog-head",
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: "lg-dialog-title",
							children: selected.title
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "lg-dialog-close",
							onClick: () => setSelected(null),
							"aria-label": t("close"),
							children: "×"
						})]
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: "lg-dialog-body",
						children: [(0, react_jsx_runtime.jsxs)("div", {
							className: "lg-block",
							children: [(0, react_jsx_runtime.jsx)("span", {
								className: "lg-block-label",
								children: t("question")
							}), (0, react_jsx_runtime.jsx)(MarkdownView, { text: selected.question, highlights: highlights.filter((hl) => hl.nodeId === selected.id && hl.field === "question") })]
						}), (0, react_jsx_runtime.jsxs)("div", {
							className: "lg-block",
							children: [(0, react_jsx_runtime.jsx)("span", {
								className: "lg-block-label",
								children: t("answer")
							}), (0, react_jsx_runtime.jsx)(MarkdownView, { text: selected.answer, highlights: highlights.filter((hl) => hl.nodeId === selected.id && hl.field === "answer") })]
						})]
					})]
				})]
			}) : null;
			return (0, react_jsx_runtime.jsxs)(react.Fragment, {
				children: [base, dialog]
			});
		}
		//#endregion
//#region apply
		/** Required services: slot registry, locale, sessions (selection), workspaces (paths). */
		const inject = ["slots", "locale", "sessions", "workspaces"];
		/** Register every Serenity AI surface: MemOS launcher, Files view, Terminal view. */
		function apply(ctx) {
			ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: "memos",
				order: 0,
				label: "MemOS"
			}, MemosButton));
			ctx.effect(() => ctx.locale.register(FILES_NS, {
				zh,
				en
			}), "serenity-ai: files dictionaries");
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "files",
				order: 20,
				locale: FILES_NS,
				label: () => ctx.locale.bind(FILES_NS)("view.files"),
				inject: (sessionId) => ({
					sessionId,
					sessions: ctx.sessions,
					workspaces: ctx.workspaces,
					locale: ctx.locale
				})
			}, FilesView));
			ctx.effect(() => ctx.locale.register(TERMINAL_NS, {
				zh: terminalZh,
				en: terminalEn
			}), "serenity-ai: terminal dictionaries");
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "terminal",
				order: 30,
				locale: TERMINAL_NS,
				label: () => ctx.locale.bind(TERMINAL_NS)("view.terminal"),
				inject: (sessionId) => ({
					sessionId,
					sessions: ctx.sessions,
					workspaces: ctx.workspaces,
					locale: ctx.locale
				})
			}, TerminalView));
			ctx.effect(() => ctx.locale.register(LOGIC_NS, {
				zh: logicZh,
				en: logicEn
			}), "serenity-ai: logic dictionaries");
			ctx.slots.inject("conversation.view", () => ctx.slots.register({
				name: "conversation.view",
				id: "logic",
				order: 40,
				locale: LOGIC_NS,
				label: () => ctx.locale.bind(LOGIC_NS)("view.logic"),
				inject: (sessionId) => ({
					sessionId,
					sessions: ctx.sessions,
					workspaces: ctx.workspaces,
					locale: ctx.locale
				})
			}, LogicView));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
