# VS Code Notifier Extension

VS Code拡張機能とshellスクリプトでシステムからVS Codeに通知を送信できます。

## 機能

- Shell scriptからVS Codeにモーダル通知を送信
- 通知タイプ: info, warning, error
- ファイルベースの通信（/tmp/vscode-notifications.json）

## 使用方法

### Shell Script

```bash
# 基本的な使用方法
./notify.sh "メッセージ"

# 通知タイプを指定
./notify.sh "警告メッセージ" "warning"
./notify.sh "エラーメッセージ" "error"
```

### インストール

1. VS Codeでこのディレクトリを開く
2. `npm install`でパッケージをインストール
3. `npm run compile`でコンパイル
4. F5キーを押して拡張機能をテスト実行

## ファイル構成

- `src/extension.ts` - 拡張機能のメインコード
- `notify.sh` - 通知送信用shellスクリプト
- `package.json` - 拡張機能の設定
- `out/` - コンパイル済みJavaScript

## 開発

```bash
npm install
npm run compile
```

## 動作原理

1. 拡張機能が起動時にファイル監視を開始
2. `notify.sh`が `/tmp/vscode-notifications.json` にメッセージを書き込み
3. 拡張機能がファイル変更を検知してVS Codeの通知APIで表示
4. VS Codeにモーダル通知が表示される