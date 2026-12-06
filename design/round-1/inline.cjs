// Folds dist/'s one script and one style sheet into dist/index.html, giving bundle.html. Function replacers, so "$&"
// and friends inside the minified code are never read as replacement patterns.
const fs = require("fs");
let h = fs.readFileSync("dist/index.html", "utf8");
const files = fs.readdirSync("dist/assets");
const js = fs.readFileSync("dist/assets/" + files.find((f) => f.endsWith(".js")), "utf8").replace(/<\/script/g, "<\\/script");
const css = fs.readFileSync("dist/assets/" + files.find((f) => f.endsWith(".css")), "utf8");
h = h.replace(/<script type="module" crossorigin src="[^"]+"><\/script>/, () => "");
h = h.replace(/<link rel="stylesheet" crossorigin href="[^"]+">/, () => "<style>" + css + "</style>");
h = h.replace("</body>", () => '<script type="module">' + js + "</script></body>");
fs.writeFileSync("bundle.html", h);
console.log("bundle.html", Math.round(h.length / 1024) + " KB", /src="\.\/assets/.test(h) ? "has external files" : "self-contained");
