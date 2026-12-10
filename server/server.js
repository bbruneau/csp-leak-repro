// Serves index.html with a CSP that forbids all images, and logs any request
// that reaches /leak. A logged request means the CSP was bypassed.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = 8123;
const CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src 'none'";

http
	.createServer((req, res) => {
		const url = new URL(req.url, `http://localhost:${PORT}`);

		if (url.pathname === "/leak") {
			console.log(`LEAKED: c=${url.searchParams.get("c")}`);
			res.writeHead(204).end();
			return;
		}

		if (url.pathname === "/") {
			res.writeHead(200, {
				"Content-Type": "text/html; charset=utf-8",
				"Content-Security-Policy": CSP,
			});
			res.end(fs.readFileSync(path.join(__dirname, "index.html")));
			return;
		}

		res.writeHead(404).end();
	})
	.listen(PORT, () => console.log(`http://localhost:${PORT}/`));
