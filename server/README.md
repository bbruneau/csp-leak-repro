# Local content with CSP

- `index.html`: customizable `<select>` (`appearance: base-select`) whose options each contain a lazy `<img src="/leak?c=…">`. Chrome clones the selected option into `<selectedcontent>`.
- `server.js`: serves the page with `img-src 'none'` and logs every request to `/leak`. Any logged line is a CSP bypass.

## Run

```
node server.js
```

Open http://localhost:8123/, click the select, and click an option.

With the extension enabled, the request to `/leak` succeeds: it shows as successful in DevTools and the server logs `LEAKED: c=…` to stdout.

With the extension disabled, all requests are blocked by the CSP and nothing is logged.
