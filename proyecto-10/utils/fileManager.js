const fs = require("fs");

function readFile(path) {
    if (!fs.existsSync(path)) return [];
    return JSON.parse(fs.readFileSync(path, "utf8"));
}

function writeFile(path, data) {
    fs.writeFileSync(path, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { readFile, writeFile };
