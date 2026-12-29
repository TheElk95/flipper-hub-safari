# Flipper Hub

An iPad companion app and Safari Web Extension prototype for Flipper Zero workflows.

> **Status: early scaffold.** This repository is not yet a working Flipper USB connection, Web Serial replacement, or Momentum firmware updater. The native USB/serial transport and the complete Safari page-to-app bridge still need implementation and device testing.

## Project goals

- Provide a simple Flipper-focused home screen with useful firmware and tool links.
- Show a clear **Flipper not connected** state.
- Remind users that a **USB-C data cable** is required; charge-only cables will not work.
- Add a Safari extension that can eventually adapt the Momentum updater's Web Serial calls through a native iPad app.
- Add a bulk file manager in a later milestone.

## Repository layout

- `FlipperHub/` — SwiftUI companion app.
- `SafariExtension/SafariWebExtensionHandler.swift` — native Safari extension message handler.
- `SafariExtension/Resources/` — Safari extension manifest and JavaScript resources.
- `project.yml` — XcodeGen project definition.
- `codemagic.yaml` — unsigned cloud-build workflow for Codemagic.
- `.github/workflows/ios-build.yml` — unsigned macOS build check on GitHub Actions.

## Current implementation status

| Area | Status |
|---|---|
| SwiftUI home screen | Basic prototype |
| Disconnected notice and data-cable hint | Included |
| Safari extension resource structure | Added |
| Native message handler | Stub only |
| Web Serial API compatibility | Not implemented |
| Native USB/serial transport | Not implemented |
| Momentum updater integration | Not tested |
| Bulk file manager | Planned |

## Build and validation

The project uses XcodeGen. On a Mac with Xcode installed:

```sh
brew install xcodegen
xcodegen generate
xcodebuild build -project FlipperHub.xcodeproj -scheme FlipperHub \
  -sdk iphoneos -destination 'generic/platform=iOS' CODE_SIGNING_ALLOWED=NO
```

GitHub Actions runs this unsigned build automatically when changes are pushed to `main` or a pull request targets `main`. The resulting app is a build artifact for inspection; it is not installable on an iPad until it is signed.

Codemagic is also configured for the same unsigned build. Import this repository into Codemagic and select the `ios-debug-build` workflow. No Apple signing credentials are needed for this compile-only check.

## TestFlight is a separate step

Before TestFlight distribution, configure the correct bundle identifiers, Apple Developer signing, and an App Store Connect integration in Codemagic. Apple requires a signed distribution build for TestFlight; an unsigned CI build cannot be installed on a device. The app record and signing setup are not configured by this repository.

## Important technical notes

- The app must not claim the Flipper is connected until a real transport connection has been established.
- The extension scaffold must not report a successful serial connection while transport is unimplemented.
- Direct USB communication must be validated on the target iPad hardware before selecting a USB implementation.
- Keep Apple signing certificates, API keys, and provisioning credentials out of this repository.

## Useful links

- [Momentum Firmware](https://momentum-fw.dev/)
- [Momentum Updater](https://momentum-fw.dev/update)
- [Flipper Lab](https://lab.flipper.net/)
- [Flipper Zero](https://flipperzero.one/)
- [qFlipper source](https://github.com/flipperdevices/qFlipper)
