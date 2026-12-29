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
- `SafariExtension/` — Safari Web Extension resources and native message handler.
- `project.yml` — XcodeGen project definition.
- `codemagic.yaml` — starting point for a cloud macOS build.

## Current implementation status

| Area | Status |
|---|---|
| SwiftUI home screen | Basic prototype |
| Disconnected notice and data-cable hint | Included |
| Safari extension files | Starter scaffold |
| Web Serial API compatibility | Not implemented |
| Native USB/serial transport | Not implemented |
| Momentum updater integration | Not tested |
| Bulk file manager | Planned |

## Build requirements

A macOS build environment with Xcode is required. The project is configured for XcodeGen:

```sh
brew install xcodegen
xcodegen generate
```

Then open `FlipperHub.xcodeproj` in Xcode, configure signing with your own Apple Developer team, and build for an iPad.

The Codemagic workflow is only a starting configuration. Before TestFlight distribution, configure the correct bundle identifiers, Apple Developer signing, and App Store Connect integration in Codemagic.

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
