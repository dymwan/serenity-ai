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
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
