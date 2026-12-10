// Minimal repro: a content script with a single empty `input` listener.
// With this loaded, Chrome lets a lazy <img> cloned into <selectedcontent>
// bypass the page's img-src CSP. Disable the extension to see it blocked.
window.addEventListener("input", () => {}, true);
