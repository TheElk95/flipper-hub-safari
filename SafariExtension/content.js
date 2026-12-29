/*
 * Page/content bridge placeholder.
 *
 * The page cannot call Safari native messaging directly. This content
 * script is the isolated-world relay to the extension background script.
 * No Web Serial API is overridden in this scaffold.
 */

(() => {
  const allowedOrigin = "https://momentum-fw.dev";

  window.addEventListener("message", async (event) => {
    if (event.source !== window || event.origin !== allowedOrigin) return;

    const data = event.data;
    if (!data || data.channel !== "flipper-hub" || data.type !== "native-request") return;

    try {
      const response = await browser.runtime.sendMessage({
        type: "FLIPPER_HUB_NATIVE_REQUEST",
        action: data.action,
        payload: data.payload
      });

      window.postMessage({
        channel: "flipper-hub",
        type: "native-response",
        requestId: data.requestId,
        response
      }, allowedOrigin);
    } catch (error) {
      window.postMessage({
        channel: "flipper-hub",
        type: "native-response",
        requestId: data.requestId,
        response: { ok: false, error: "EXTENSION_MESSAGE_FAILED", detail: String(error) }
      }, allowedOrigin);
    }
  });
})();
