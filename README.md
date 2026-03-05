# error-sound-alert README

This is the README for extension "error-sound-alert".

It started as a joke on this linkedin post - (https://www.linkedin.com/feed/update/urn:li:activity:7435273402283786240?utm_source=share&utm_medium=member_desktop&rcm=ACoAACHJJj0BlVDCvVA0CdhUWNdlM3WYFPpcgS4)

Where I sarcastically wrote on it and some guy asked me for the github link so here it is. 

Tired of having to constantly check your Problems panel? 
Want to know *exactly* when you've mistyped a command, missed a semicolon, or broken your code? 

**Error Sound Alert** listens to your workspace in real-time. The very second VS Code detects a new `Error`-level diagnostic, it plays a customizable audio cue (`error.mp3`) alerting you instantly! 

Never assume your code is error-free again—your ears will let you know! 🎧 

## ✨ Features
- 🔈 **Instant Audio Feedback:** Plays a clear sound effect the moment a new severe Error is detected.
- 🧠 **Smart Logic:** It only plays on *Errors* (not thousands of Warnings or Infos) and won't overlap sounds if multiple errors happen simultaneously!
- 🪟 **Native OS Integration:** It uses built-in OS utilities (`powershell` on Win, `afplay` on Mac, `paplay` on Linux). **No extra dependencies or players required!**
- 🛡️ **Zero Setup:** Just install and code. It activates automatically when VS Code finishes starting up.

## 🚀 How to use it locally
If you are developing or testing this extension locally:

1. Clone or open the `error-sound-alert` folder in VS Code.
2. Run `npm install` to install dependencies.
3. Press `F5` on your keyboard to launch a new **"Extension Development Host"** window.
4. In that new window, open any file (like `.js`, `.py`, `.html`).
5. Intentionally create a syntax error (e.g. `const x = ;`).
6. **Hear the sound! 🔊**

## 🎨 Changing the Sound Effect
Want a different sound? Replacing the alert tone is incredibly easy!
1. Find any `.mp3` file you like (e.g., a "bloop", a buzzer, or a duck quack 🦆).
2. Rename it to `error.mp3`.
3. Drop it into the root directory of this extension folder (replacing the existing `error.mp3`).
4. Reload VS Code!

## ⚙️ Requirements
This extension requires **VS Code version 1.107.0** or higher.
No external audio players are required—your operating system handles playback natively.

## 🐛 Troubleshooting & Known Issues
- If you are on an older, highly customized, or heavily restricted corporate Windows machine, PowerShell script execution (`Start-Process`) might be disabled by your admin. 
- Ensure your computer's speakers are unmuted!
