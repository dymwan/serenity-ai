# Usage

你可以直接告诉dsh：```根据 https://github.com/dymwan/serenity-ai 为这台电脑进行配置```

亲测Windows也可以直接迁移


# Serenity AI

DSH（DeepSeek Harness）Web GUI 插件包 —— 一个包集成三个界面组件，全部**实时跟随左侧选中的工作区**：

| 组件 | 位置 | 说明 |
|---|---|---|
| **MemOS 启动按钮** | 侧边栏底部（设置上方） | 点击在新标签页打开 MemOS viewer（http://127.0.0.1:18801） |
| **文件视图** | 会话区标签「文件」 | 当前工作区可展开目录树 + 内置预览（文本 / 图片 / 二进制识别），懒加载 + 缓存 |
| **终端视图** | 会话区标签「终端」 | 真实交互式终端（xterm.js + node-pty），在工作区目录启动登录 shell |

## 界面预览

**文件视图** —— 当前工作区目录树 + 内置文本/图片预览

![文件视图](figs/文件示例.png)

**终端视图** —— 工作区目录内的交互式终端（Menlo 字体，浅色主题）

![终端视图](figs/终端示例.png)

## 架构

单包双面（与官方插件同一机制）：

- **宿主侧** host.js（loader 行 @dsh-local/serenity-ai/host）— 在 DSH web server 上注册：
  - /local/workspace-files/list|content|raw — 文件浏览器三接口（路径围栏：仅工作区根之下）
  - /local/terminal/xterm/* — xterm 静态资源（同源托管，离线可用）
  - /local/terminal/pty — WebSocket 升级路由 → node-pty 会话
- **客户端侧** client.js（loader 行 @dsh-local/serenity-ai）— 一个 bundle 注册三个 UI 面：
  - sidebar.footer.action（MemOS 按钮）
  - conversation.view id=files / id=terminal
  - 根路径推导：sessions.list.current → 所属工作区规范路径（回退会话 cwd），订阅两个 store 实时跟随

## 安装（macOS，DSH web profile）

```bash
# 1. 链接到 profile（或加入 profile package.json 的 dependencies: "file:<repo>"）
ln -s "$(pwd)" ~/.dsh/profiles/web/node_modules/@dsh-local/serenity-ai

# 2. 在 ~/.dsh/profiles/web/cordis.patch.yml 追加：
# - insert:
#     - id: serenity-host
#       name: '@dsh-local/serenity-ai/host'
#       inject: [webServer, workspaceRegistry]
#     - id: serenity
#       name: '@dsh-local/serenity-ai'

# 3. 重启 dsh web
```

## 依赖（原始链接）

运行时依赖（宿主侧，均声明于 package.json）：

| 包 | 版本 | 原始链接 |
|---|---|---|
| xterm.js | 5.3.0（随包托管于 assets/） | https://www.npmjs.com/package/xterm · https://github.com/xtermjs/xterm.js |
| xterm-addon-fit | 0.8.0 | https://www.npmjs.com/package/xterm-addon-fit |
| node-pty | 1.2.0-beta.15 | https://www.npmjs.com/package/node-pty · https://github.com/microsoft/node-pty |
| ws | 8.21.3 | https://www.npmjs.com/package/ws · https://github.com/websockets/ws |

宿主环境：

| 依赖 | 链接 |
|---|---|
| @deepseek-ai/dsh（DeepSeek Harness） | https://github.com/deepseek-ai/deepseek-harness |
| @memtensor/memos-local-plugin（MemOS，按钮目标） | https://www.npmjs.com/package/@memtensor/memos-local-plugin |

> node-pty / ws 未随包安装时，通过 DSH 安装目录的 node_modules 解析（profile 级 ~/.dsh/profiles/node_modules 已有链接）；如失效，在 profile 内 pnpm add node-pty ws 即可。

## macOS 说明

- **字体**：Menlo（macOS 终端默认字体），终端配色采用 macOS Terminal "Basic" 浅色 ANSI 色板
- **shell**：默认 $SHELL（macOS 为 zsh），TERM=xterm-256color
- **node-pty**：使用 darwin 平台 prebuilds（arm64/x64），macOS 开箱即用
- **路径围栏**：文件/终端仅允许访问已注册工作区路径（及宿主 cwd）之下，越界 403 / 拒绝启动
- **可迁移性**：纯文件包、零构建步骤；xterm 资源内置，离线可用；换机后按「安装」三步即可

## License

MIT
