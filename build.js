const fs = require("fs");
const path = require("path");

const src = fs.readFileSync(path.join(__dirname, "src/index.js"), "utf8");
const outDir = path.join(__dirname, "dist");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir);
}

fs.writeFileSync(path.join(outDir, "index.js"), src);
console.log("Build complete: dist/index.js");
