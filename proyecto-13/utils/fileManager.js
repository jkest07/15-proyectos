const fs = require("fs");
const path = require("path");

function leer(ruta) {
    if (!fs.existsSync(ruta)) return [];
    const data = fs.readFileSync(ruta, "utf8");
    return JSON.parse(data || "[]");
}

function guardar(ruta, data) {
    fs.writeFileSync(ruta, JSON.stringify(data, null, 2), "utf8");
}

module.exports = { leer, guardar };
