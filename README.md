# CSP leak repro

With a content script that has one empty `input` listener, a lazy `<img>` cloned into `<selectedcontent>` of a customizable `<select>` (`appearance: base-select`) loads despite the page's `img-src 'none'` CSP.

## Run

1. `chrome://extensions` → Developer mode → Load unpacked → select `extension/`.
2. `cd server && node server.js`
3. Open http://localhost:8123/, focus the select, and type a letter (or pick an option).

Extension enabled: `/leak` succeeds and the server logs `LEAKED: c=…`. Extension disabled: the CSP blocks every request and nothing is logged.
