# VS Code Simplest Notifier

外部から簡単にVS Codeに通知を送信できる拡張機能です。JSONファイルに書き込むだけで通知が表示されます。
通知により非アクティブなウィンドウをタスクバーで点滅させることが出来ます。

## 機能

- ファイルベースの簡単な通知システム
- 外部スクリプト、CI/CD、他のアプリケーションから簡単に通知可能
- 通知タイプ: info, warning, error
- 通信ファイル: `/tmp/vscode-notifications.json`

## 使用方法

### 最も簡単な方法

```bash
# 基本的な通知
echo '{"message": "Hello from terminal!", "type": "info"}' > /tmp/vscode-notifications.json

# 警告通知
echo '{"message": "Warning message", "type": "warning"}' > /tmp/vscode-notifications.json

# エラー通知
echo '{"message": "Error occurred", "type": "error"}' > /tmp/vscode-notifications.json
```

## 動作原理

1. 拡張機能が起動時にファイル監視を開始
2. `/tmp/vscode-notifications.json` にメッセージを書き込み
3. 拡張機能がファイル変更を検知してVS Codeの通知APIで表示
4. VS Codeに通知が表示される

## ライセンス

MIT License - 詳細は [LICENSE](LICENSE) ファイルをご覧ください。

## 作者

**Sakaguchi Ryo**  
📧 sakaguchi@sk-techfirm.com

- GitHub: [@sk-guritech](https://github.com/sk-guritech)
- リポジトリ: [vscode-simplest-notifier](https://github.com/sk-guritech/vscode-simplest-notifier)
