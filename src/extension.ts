import * as vscode from "vscode";
import * as fs from "fs";

const NOTIFICATION_FILE = "/tmp/vscode-notifications.json";
let fileWatcher: fs.FSWatcher | undefined;

export function activate(context: vscode.ExtensionContext) {
  startFileWatcher();

  const disposable = vscode.commands.registerCommand(
    "vscode-notifier.showNotification",
    (message: string, type: string = "info") => showNotification(message, type),
  );

  context.subscriptions.push(disposable);
}

function startFileWatcher() {
  if (fs.existsSync(NOTIFICATION_FILE)) {
    processNotificationFile();
  }

  fileWatcher = fs.watch("/tmp", (eventType, filename) => {
    if (
      filename === "vscode-notifications.json" &&
      (eventType === "rename" || eventType === "change")
    ) {
      setTimeout(processNotificationFile, 100);
    }
  });
}

function processNotificationFile() {
  try {
    if (!fs.existsSync(NOTIFICATION_FILE)) return;

    const data = fs.readFileSync(NOTIFICATION_FILE, "utf8");
    const notification = JSON.parse(data);
    showNotification(notification.message, notification.type || "info");
    fs.unlinkSync(NOTIFICATION_FILE);
  } catch (error) {
    console.error("Error processing notification:", error);
  }
}

function showNotification(message: string, type: string) {
  switch (type) {
    case "warning":
      vscode.window.showWarningMessage(message, { modal: true }, "OK");
      break;
    case "error":
      vscode.window.showErrorMessage(message, { modal: true }, "OK");
      break;
    default:
      vscode.window.withProgress(
        {
          location:    vscode.ProgressLocation.Notification,
          title:       message,
          cancellable: false
        },
        async (progress) => {
          for (let i = 0; i < 50; i++) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            progress.report({ increment: 2 });
          }
        }
      );
  }
}

export function deactivate() {
  if (fileWatcher) {
    fileWatcher.close();
  }

  if (fs.existsSync(NOTIFICATION_FILE)) {
    try {
      fs.unlinkSync(NOTIFICATION_FILE);
    } catch (error) {
      console.error("Failed to remove notification file:", error);
    }
  }
}
