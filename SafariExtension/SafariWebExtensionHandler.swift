import Foundation
import SafariServices

/// Native messaging endpoint for the Safari Web Extension.
///
/// This is deliberately a status-only stub. USB/serial transport and
/// Web Serial compatibility are not implemented yet.
final class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        let response: [String: Any] = [
            "ok": false,
            "connected": false,
            "error": "NOT_IMPLEMENTED",
            "message": "Flipper USB/serial transport has not been implemented."
        ]

        let responseItem = NSExtensionItem()
        responseItem.userInfo = [SFExtensionMessageKey: response]
        context.completeRequest(returningItems: [responseItem], completionHandler: nil)
    }
}
