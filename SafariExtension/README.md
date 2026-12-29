# Safari Extension scaffold

This folder contains the initial Safari Web Extension resources and native
message handler source expected by `project.yml`.

## Files

- `manifest.json` — extension metadata and Momentum site scope.
- `content.js` — isolated content-script relay.
- `background.js` — forwards requests to the native extension handler.
- `SafariWebExtensionHandler.swift` — native endpoint, currently a safe stub.

## Not implemented

This is **not** a Web Serial polyfill and does not communicate with a Flipper
Zero yet. The native handler returns `NOT_IMPLEMENTED` by design. A real
transport, lifecycle handling, serial stream semantics, and firmware-update
testing are required before enabling updater operations.
