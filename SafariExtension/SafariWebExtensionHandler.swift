import Foundation

/// Native messaging endpoint for the Safari Web Extension.
///
/// USB/serial transport is deliberately not implemented yet. Returning an
/// explicit error prevents the extension from pretending that a Flipper is
/// connected or that Web Serial operations succeeded.
final class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        let response: [String: Any] = [
            "ok": false,
            "connected": false,
            "error": "NOT_IMPLEMENTED",
            "message": "Flipper USB/serial transport has not been implemented."
        ]

        let item = NSExtensionItem()
        item.userInfo = [SFExtensionMessageKey: response]
        context.completeRequest(returningItems: [item], completionHandler: nil)
    }
}
