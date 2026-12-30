# VSCode Reveal After Rename

在 VS Code 资源管理器中重命名文件后，自动打开新文件名对应的标签页，并在资源管理器中定位该文件。

这是一个由 [Init Script](https://github.com/bodil/vscode-init-script) 加载的 JavaScript 脚本。仓库仅包含自定义脚本和使用说明。

## 安装

1. 在 VS Code 中安装 **Init Script**（扩展 ID 为 `bodil.init-script`）。
2. 下载 [init.js](./init.js)，放入 VS Code 用户配置目录。Windows 默认路径为 `%APPDATA%\Code\User\init.js`。
3. 如果已有初始化脚本，请保留原有逻辑，将监听器合并到现有的 `init(context)` 中，避免覆盖文件或重复声明 `vscode`。如果设置了 `init-script.path`，请使用指定路径。
4. 在命令面板运行 `Developer: Reload Window`。

## 使用

打开工作区，在资源管理器中选中一个普通文件，按 F2 修改文件名并回车。脚本会以非预览模式打开文件，再通过 `revealInExplorer` 定位新路径。

- 仅处理工作区内同一目录中的单文件重命名。
- 忽略文件夹、跨目录移动和一次包含多个文件的重命名事件。
- 连续快速改名时，脚本会检查操作顺序，减少旧操作抢回选中位置的情况。
- 通过 VS Code 的 `onDidRenameFiles` 事件触发，外部文件管理器中的改名不会触发该事件。

要停用此功能，请移除对应监听器并重新加载窗口。
