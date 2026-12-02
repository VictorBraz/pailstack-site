---
title: Pailstack
---

# Pailstack

Desktop explorer for AWS services and local emulators such as LocalStack.

## Download

- Linux (x86_64, AppImage): [Pailstack-linux-x86_64.AppImage](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-linux-x86_64.AppImage)
- macOS, Apple Silicon (arm64, M1 and later): [Pailstack-macOS-arm64.dmg](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-arm64.dmg)
- macOS, Intel (x64): [Pailstack-macOS-x64.dmg](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-x64.dmg)
- Windows (installer): [Pailstack-Windows-Setup.exe](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-Windows-Setup.exe)

Every link always points to the newest release. To pick an older build, see [all releases](https://github.com/VictorBraz/pailstack-site/releases).

Builds are unsigned, so the first launch needs one extra step on each platform.

### First run

- **Linux:** run `chmod +x Pailstack-linux-x86_64.AppImage`, then `./Pailstack-linux-x86_64.AppImage`.
- **macOS:** choose arm64 for Apple Silicon (M1 or later) or x64 for Intel. Open the `.dmg` and drag Pailstack to Applications. If the first open is blocked, go to System Settings > Privacy & Security and click Open Anyway. Alternatively, run `xattr -cr /Applications/Pailstack.app` in Terminal.
- **Windows:** if SmartScreen shows a warning, click More info, then Run anyway.

- [Privacy policy](privacy.html)
