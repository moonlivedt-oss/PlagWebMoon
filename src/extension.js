const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const { sanitizeFolderName } = require('./utils/escape');
const { generateHTML } = require('./generator/html');
const { generateCSS } = require('./generator/css');
const { generateJS } = require('./generator/clientScript');
const { getWebviewContent } = require('./webview/getWebviewContent');
const { analyzeAccessibility } = require('./analyzer/accessibility');

function activate(context) {
    console.log('[One Page Site Builder] Расширение активировано');

    const disposable = vscode.commands.registerCommand('onepage.createSite', async (uri) => {
        const targetFolder = uri && uri.fsPath ? uri.fsPath : null;

        let previewPanel = null; // панель живого предпросмотра

        const panel = vscode.window.createWebviewPanel(
            'onePageBuilder',
            'Создать одностраничный сайт',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                retainContextWhenHidden: true
            }
        );

        panel.webview.html = getWebviewContent();

        panel.webview.onDidReceiveMessage(
            async (message) => {
                if (!message || typeof message !== 'object') return;
                switch (message.command) {
                    case 'generateSite':
                        try {
                            const result = await generateSite(message.data, targetFolder);
                            if (result.ok) {
                                const action = await vscode.window.showInformationMessage(
                                    `Сайт «${result.siteName}» успешно создан!`,
                                    'Открыть в браузере',
                                    'Готово'
                                );
                                if (action === 'Открыть в браузере') {
                                    const filePath = path.join(result.sitePath, 'index.html');
                                    vscode.env.openExternal(vscode.Uri.file(filePath));
                                }
                                panel.dispose();
                            } else {
                                panel.webview.postMessage({ command: 'generationFailed', reason: result.reason });
                            }
                        } catch (err) {
                            vscode.window.showErrorMessage(`Ошибка генерации сайта: ${err.message || err}`);
                            panel.webview.postMessage({ command: 'generationFailed', reason: 'exception' });
                        }
                        break;

                    case 'runAccessibilityCheck':
                        try {
                            const issues = analyzeAccessibility(message.data || {});
                            panel.webview.postMessage({ command: 'accessibilityResult', issues: issues });
                        } catch (err) {
                            panel.webview.postMessage({ command: 'accessibilityResult', issues: [], error: String(err.message || err) });
                        }
                        break;

                    case 'exportProject':
                        try {
                            const uri = await vscode.window.showSaveDialog({
                                title: 'Сохранить настройки проекта',
                                defaultUri: vscode.Uri.file(`${(message.data && message.data.siteName) || 'project'}.json`),
                                filters: { 'JSON': ['json'] }
                            });
                            if (uri) {
                                const fs = require('fs');
                                fs.writeFileSync(uri.fsPath, JSON.stringify(message.data, null, 2), 'utf8');
                                vscode.window.showInformationMessage('Настройки экспортированы в ' + uri.fsPath);
                            }
                        } catch (err) {
                            vscode.window.showErrorMessage('Не удалось сохранить: ' + (err.message || err));
                        }
                        break;

                    case 'importProject':
                        try {
                            const uris = await vscode.window.showOpenDialog({
                                title: 'Загрузить настройки проекта',
                                canSelectMany: false,
                                filters: { 'JSON': ['json'] }
                            });
                            if (uris && uris[0]) {
                                const fs = require('fs');
                                const raw = fs.readFileSync(uris[0].fsPath, 'utf8');
                                const parsed = JSON.parse(raw);
                                panel.webview.postMessage({ command: 'projectImported', data: parsed });
                            }
                        } catch (err) {
                            vscode.window.showErrorMessage('Не удалось импортировать: ' + (err.message || err));
                        }
                        break;

                    case 'saveProgress':
                        // Автосохранение в Memento
                        try {
                            context.globalState.update('lastProject', message.data);
                        } catch (err) { /* игнорируем */ }
                        break;

                    case 'requestDraft':
                        // Webview просит вернуть последний сохранённый черновик
                        try {
                            const draft = context.globalState.get('lastProject');
                            if (draft) {
                                panel.webview.postMessage({ command: 'draftAvailable', data: draft });
                            }
                        } catch (err) { /* игнорируем */ }
                        break;

                    case 'clearDraft':
                        try {
                            context.globalState.update('lastProject', undefined);
                        } catch (err) { /* игнорируем */ }
                        break;

                    case 'showPreview':
                        try {
                            const data = message.data || {};
                            // Собираем автономный HTML с инлайн стилями и скриптом
                            const rawHtml = generateHTML(data);
                            const css = generateCSS(data);
                            const js = generateJS(data);
                            const inlineHtml = rawHtml
                                .replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
                                .replace('<script src="script.js"></script>', '<script>\n' + js + '\n</script>');

                            if (!previewPanel) {
                                previewPanel = vscode.window.createWebviewPanel(
                                    'onePagePreview',
                                    '👁 Предпросмотр сайта',
                                    vscode.ViewColumn.Beside,
                                    { enableScripts: true, retainContextWhenHidden: true }
                                );
                                previewPanel.onDidDispose(function () { previewPanel = null; }, null, context.subscriptions);
                            }
                            previewPanel.webview.html = inlineHtml;
                            previewPanel.reveal(vscode.ViewColumn.Beside, true);
                        } catch (err) {
                            vscode.window.showErrorMessage('Не удалось открыть предпросмотр: ' + (err.message || err));
                        }
                        break;
                }
            },
            undefined,
            context.subscriptions
        );

        panel.onDidDispose(function () {
            if (previewPanel) {
                previewPanel.dispose();
                previewPanel = null;
            }
        }, null, context.subscriptions);
    });

    context.subscriptions.push(disposable);

    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    statusBarItem.command = 'onepage.createSite';
    statusBarItem.text = '$(globe) Создать сайт';
    statusBarItem.tooltip = 'One Page Site Builder (Ctrl+Alt+W)';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);
}

async function generateSite(data, targetFolder) {
    if (!data || typeof data !== 'object') {
        vscode.window.showErrorMessage('Получены некорректные данные');
        return { ok: false, reason: 'invalid-data' };
    }

    let projectPath = targetFolder;
    if (!projectPath) {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            const choice = await vscode.window.showErrorMessage(
                'Откройте папку проекта или вызовите плагин из контекстного меню папки',
                'Открыть папку'
            );
            if (choice === 'Открыть папку') {
                await vscode.commands.executeCommand('vscode.openFolder');
            }
            return { ok: false, reason: 'no-workspace' };
        }
        projectPath = workspaceFolders[0].uri.fsPath;
    }

    const folderName = sanitizeFolderName(data.siteName);
    if (!folderName) {
        vscode.window.showErrorMessage('Некорректное название сайта. Используйте буквы и цифры.');
        return { ok: false, reason: 'invalid-name' };
    }

    if (!Array.isArray(data.sections) || data.sections.length === 0) {
        vscode.window.showErrorMessage('Добавьте хотя бы одну секцию');
        return { ok: false, reason: 'no-sections' };
    }

    const sitePath = path.join(projectPath, folderName);
    if (fs.existsSync(sitePath)) {
        const choice = await vscode.window.showWarningMessage(
            `Папка «${folderName}» уже существует. Перезаписать файлы?`,
            { modal: true },
            'Перезаписать',
            'Отмена'
        );
        if (choice !== 'Перезаписать') {
            return { ok: false, reason: 'user-cancelled' };
        }
    } else {
        fs.mkdirSync(sitePath, { recursive: true });
    }

    const htmlContent = generateHTML(data);
    const cssContent = generateCSS(data);
    const jsContent = generateJS(data);

    fs.writeFileSync(path.join(sitePath, 'index.html'), htmlContent, 'utf8');
    fs.writeFileSync(path.join(sitePath, 'style.css'), cssContent, 'utf8');
    fs.writeFileSync(path.join(sitePath, 'script.js'), jsContent, 'utf8');

    const htmlDoc = await vscode.workspace.openTextDocument(path.join(sitePath, 'index.html'));
    await vscode.window.showTextDocument(htmlDoc);

    return { ok: true, siteName: data.siteName, folderName, sitePath };
}

function deactivate() {}

module.exports = { activate, deactivate };
