# Flipper Hub Safari scaffold 0.2.0

This is a cloud-build-ready **starter scaffold**, not a working USB updater.

## Included
- SwiftUI iPad companion app
- Safari Web Extension target and native message handler
- Manifest V3 JSON, content script and background script
- XcodeGen `project.yml`
- Codemagic `codemagic.yaml`

## Current limitations
The native handler deliberately returns `NOT_IMPLEMENTED`. No USB serial driver or Web Serial polyfill is included. Direct Flipper USB communication on this iPad must be validated before implementing transport. This scaffold must not be described as a functioning Momentum updater.

## Build
The project definition uses XcodeGen. A macOS cloud builder must install XcodeGen, run `xcodegen generate`, then archive the `FlipperHub` scheme. The Codemagic workflow is a starting point and requires signing and App Store Connect integration configured in Codemagic.

Replace both placeholder bundle IDs (`au.com.example.FlipperHub` and `au.com.example.FlipperHub.SafariExtension`) with identifiers registered to your Apple Developer team. Keep signing credentials out of GitHub.

After installation, enable the extension in iPad Settings → Apps → Safari → Extensions and grant access to `momentum-fw.dev`.
