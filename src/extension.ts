import * as vscode from 'vscode';

function getResourcePath(doc: vscode.TextDocument, pos: vscode.Position): string | null {
  const lines = doc.getText().split('\n');
  const m = lines[pos.line].match(/^(\s*)([\w$]+)\s*:/);
  if (!m) return null;
  const parts = [m[2]];
  let indent = m[1].length;
  for (let i = pos.line - 1; i >= 0 && indent > 0; i--) {
    const p = lines[i].match(/^(\s*)([\w$]+)\s*[:{]/);
    if (p && p[1].length < indent) { parts.unshift(p[2]); indent = p[1].length; }
  }
  return parts.join('.');
}

export function activate(ctx: vscode.ExtensionContext): void {
  ctx.subscriptions.push(
    vscode.commands.registerCommand('copyResourcePath.copy', async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) return;
      const path = getResourcePath(editor.document, editor.selection.active);
      if (!path) return void vscode.window.showWarningMessage('No se encontró un key en la línea actual');
      await vscode.env.clipboard.writeText(path);
      vscode.window.showInformationMessage(`Copiado: ${path}`);
    })
  );
}

export function deactivate(): void {}
