import * as vscode from 'vscode';
import * as fs from 'fs';

const NOTIFICATION_FILE = '/tmp/vscode-notifications.json';
let fileWatcher: fs.FSWatcher | undefined;

export function activate(context: vscode.ExtensionContext) {
    console.log('vscode-notifier extension is now active');

    // 通知ファイルを監視
    startFileWatcher();

    // コマンド登録
    let disposable = vscode.commands.registerCommand('vscode-notifier.showNotification', (message: string, type: string = 'info') => {
        showNotification(message, type);
    });

    context.subscriptions.push(disposable);
}

function startFileWatcher() {
    console.log('Starting file watcher for:', NOTIFICATION_FILE);

    // 既存のファイルをチェック
    if (fs.existsSync(NOTIFICATION_FILE)) {
        console.log('Found existing notification file, processing...');
        processNotificationFile();
    }

    // 通知ファイルを監視
    fileWatcher = fs.watch('/tmp', (eventType, filename) => {
        console.log(`File event: ${eventType} for ${filename}`);

        if (filename === 'vscode-notifications.json') {
            // renameイベント（ファイル作成）も処理
            if (eventType === 'rename' || eventType === 'change') {
                // 少し待ってからファイルを読む（書き込み完了を待つ）
                setTimeout(() => {
                    processNotificationFile();
                }, 100);
            }
        }
    });

    console.log('File watcher started');
}

function processNotificationFile() {
    try {
        if (!fs.existsSync(NOTIFICATION_FILE)) {
            console.log('Notification file does not exist');
            return;
        }

        // ファイルを読み込んで処理
        const data = fs.readFileSync(NOTIFICATION_FILE, 'utf8');
        console.log('Read notification data:', data);

        const notification = JSON.parse(data);
        showNotification(notification.message, notification.type || 'info');

        // 処理後にファイルを削除
        fs.unlinkSync(NOTIFICATION_FILE);
        console.log('Notification processed and file deleted');
    } catch (error) {
        console.error('Error processing notification:', error);
    }
}

function showNotification(message: string, type: string) {
    console.log(`Showing ${type} notification: ${message}`);
    console.log(`Platform: ${process.platform}, Remote: ${vscode.env.remoteName}`);

    // モーダル通知のみを表示
    showVSCodeVisualNotification(message, type.charAt(0).toUpperCase() + type.slice(1) + ' Notification', type);

    console.log('Notification processing complete');
}



function showVSCodeVisualNotification(message: string, _title: string, type: string) {
    console.log(`Creating VS Code modal notification with type: "${type}"`);

    const showModalNotification = async () => {
        try {
            console.log(`Showing ${type} modal notification...`);
            console.log(`Type comparison - warning: ${type === 'warning'}, error: ${type === 'error'}`);

            switch (type) {
                case 'warning':
                    console.log('Using showWarningMessage');
                    await vscode.window.showWarningMessage(
                        message,
                        { modal: true },
                        '確認'
                    );
                    break;
                case 'error':
                    console.log('Using showErrorMessage');
                    await vscode.window.showErrorMessage(
                        message,
                        { modal: true },
                        '確認'
                    );
                    break;
                default: // 'info' or other
                    console.log('Using showInformationMessage (default)');
                    await vscode.window.showInformationMessage(
                        message,
                        { modal: true },
                        '確認'
                    );
                    break;
            }

            console.log('Modal notification closed');

        } catch (error) {
            console.error('Modal notification failed:', error);
        }
    };

    // 即座にモーダルダイアログを表示
    showModalNotification();

    console.log('VS Code modal notification created');
}



export function deactivate() {
    // ファイルウォッチャーをクリーンアップ
    if (fileWatcher) {
        fileWatcher.close();
    }

    // 通知ファイルをクリーンアップ
    if (fs.existsSync(NOTIFICATION_FILE)) {
        try {
            fs.unlinkSync(NOTIFICATION_FILE);
        } catch (error) {
            console.error('Failed to remove notification file:', error);
        }
    }
}