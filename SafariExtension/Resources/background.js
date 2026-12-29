/*
 * Flipper Hub Safari Web Extension background script.
 *
 * Transport stub only: this does not implement Web Serial or USB access.
 */

browser.runtime.onMessage.addListener((message) => {
  if (!message || message.type !== "FLIPPER_HUB_NATIVE_REQUEST") {
    return Promise.resolve({ ok: false, error: "UNKNOWN_MESSAGE" });
  }

  return browser.runtime.sendNativeMessage(
    "au.com.example.FlipperHub.SafariExtension",
    {
      action: message.action || "status",
      payload: message.payload || {}
    }
  ).catch((error) => ({
    ok: false,
    connected: false,
    error: "NATIVE_MESSAGING_FAILED",
    detail: String(error)
  }));
});
