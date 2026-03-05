// The module 'vscode' contains the VS Code extensibility API
const vscode = require('vscode');
const path = require('path');
const cp = require('child_process');

// This method is called when your extension is activated
function activate(context) {
    let lastErrorCount = 0;
    let isPlaying = false;

    vscode.languages.onDidChangeDiagnostics(() => {
        let currentErrorCount = 0;

        // Calculate total errors across all files
        const allDiagnostics = vscode.languages.getDiagnostics();
        for (const [, diagnostics] of allDiagnostics) {
            for (const diag of diagnostics) {
                if (diag.severity === vscode.DiagnosticSeverity.Error) {
                    currentErrorCount++;
                }
            }
        }

        // Only play if errors increased and not currently playing
        if (currentErrorCount > lastErrorCount && !isPlaying) {
            isPlaying = true;
            const soundPath = path.join(context.extensionPath, 'error.mp3');
            const platform = process.platform;

            const callback = (err) => {
                isPlaying = false;
                if (err) {
                    console.log(err);
                    vscode.window.showErrorMessage('Failed to play sound: ' + err.message);
                }
            };

            if (platform === 'win32') {
                const escapedPath = soundPath.replace(/'/g, "''");
                // Play in background without sleeping the node process
                const psScript = `Add-Type -AssemblyName presentationCore; $mediaPlayer = New-Object system.windows.media.mediaplayer; $mediaPlayer.Open('${escapedPath}'); $mediaPlayer.Play(); Start-Sleep -s 1`;
                cp.exec(`powershell -w hidden -Command "${psScript}"`, callback);
            } else if (platform === 'darwin') {
                cp.exec(`afplay "${soundPath}"`, callback);
            } else {
                cp.exec(`paplay "${soundPath}"`, callback);
            }
        }

        lastErrorCount = currentErrorCount;
    });

}

function deactivate() { }

module.exports = {
    activate,
    deactivate
};