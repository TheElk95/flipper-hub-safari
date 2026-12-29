/*
 * Page/content bridge placeholder.
 *
 * This relay does not override navigator.serial. A full Web Serial
 * compatibility layer must be designed and tested before updater use.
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
        response: {
          ok: false,
          connected: false,
          error: "EXTENSION_MESSAGE_FAILED",
          detail: String(error)
        }
      }, allowedOrigin);
    }
  });
})();
