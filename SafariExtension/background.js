/*
 * Flipper Hub Safari extension background script.
 *
 * This is intentionally a transport stub. It does not emulate Web Serial
 * and must not report a successful Flipper connection until a real native
 * USB/serial implementation exists.
 */

browser.runtime.onMessage.addListener((message, sender) => {
  if (!message || message.type !== "FLIPPER_HUB_NATIVE_REQUEST") {
    return Promise.resolve({ ok: false, error: "UNKNOWN_MESSAGE" });
  }

  return browser.runtime.sendNativeMessage("au.com.example.FlipperHub", {
    action: message.action || "status",
    payload: message.payload || {}
  }).catch((error) => ({
    ok: false,
    error: "NATIVE_MESSAGING_FAILED",
    detail: String(error)
  }));
});
