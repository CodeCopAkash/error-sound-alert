const path = require('path');
const cp = require('child_process');

const soundPath = path.join(__dirname, 'error.mp3');
const escapedPath = soundPath.replace(/'/g, "''");
const psScript = `Add-Type -AssemblyName presentationCore; $mediaPlayer = New-Object system.windows.media.mediaplayer; $mediaPlayer.Open('${escapedPath}'); $mediaPlayer.Play(); Start-Sleep -s 5`;

console.log('Running powershell script:', psScript);

cp.exec(`powershell -w hidden -Command "${psScript}"`, (err, stdout, stderr) => {
    if (err) {
        console.error('Error:', err);
    }
    if (stdout) console.log('stdout:', stdout);
    if (stderr) console.error('stderr:', stderr);
    console.log('Done');
});
