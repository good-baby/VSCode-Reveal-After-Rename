// 供 bodil.init-script 加载。若已有 init 函数，请将监听器合并到原函数中。
const vscode = require('vscode');

exports.init = function init(context) {
  // 快速连续改名时，避免较早的异步操作把选中项切回旧文件。
  let lastRename = 0;
  const listener = vscode.workspace.onDidRenameFiles(async ({ files }) => {
    const current = ++lastRename;
    if (files.length !== 1) return;
    const { oldUri, newUri } = files[0];
    const parent = uri => vscode.Uri.joinPath(uri, '..').toString();
    if (parent(oldUri) !== parent(newUri)) return;
    if (!vscode.workspace.getWorkspaceFolder(newUri)) return;

    try {
      const { type } = await vscode.workspace.fs.stat(newUri);
      if (current !== lastRename || !(type & vscode.FileType.File)) return;

      await vscode.commands.executeCommand('vscode.open', newUri, { preview: false });
      if (current !== lastRename) return;
      // 即使文件已在当前标签中打开，也显式定位到新路径。
      await vscode.commands.executeCommand('revealInExplorer', newUri);
    } catch (err) {
      if (current === lastRename) {
        console.warn('[init.js] 无法打开或定位重命名后的文件', newUri.toString(), err);
      }
    }
  });
  context.subscriptions.push(listener);
};
