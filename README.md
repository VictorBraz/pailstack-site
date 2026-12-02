# pailstack-site

Public site and release downloads for Pailstack, a desktop explorer for AWS services and local emulators such as LocalStack.

The Pailstack source repository is private. This repository holds only the GitHub Pages site and the published release binaries.

- Site: https://victorbraz.github.io/pailstack-site/
- Downloads: https://github.com/VictorBraz/pailstack-site/releases

## Download links

These links always resolve to the newest release, so they never need updating:

- [Pailstack-linux-x86_64.AppImage](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-linux-x86_64.AppImage)
- [Pailstack-macOS-arm64.dmg](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-arm64.dmg)
- [Pailstack-macOS-x64.dmg](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-x64.dmg)
- [Pailstack-Windows-Setup.exe](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-Windows-Setup.exe)

## How releases arrive

Releases are published by the Pailstack CI when a version tag `vX.Y.Z` is pushed to the source repository. CI creates a release `vX.Y.Z` here, targeting `main`, and uploads the four assets above under fixed names without a version number.

Only the newest 2 releases are kept. Older releases and their tags are deleted automatically.

## Files

- `index.md`: home page with download links and first-run notes (Jekyll, served by GitHub Pages).
- `privacy.md`: privacy policy, linked from the home page.
- `README.md`: this file.
