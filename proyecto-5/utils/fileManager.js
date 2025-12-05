const fs = require("fs").promises;
const path = require("path");

const ruta = path.join(__dirname, "..", "data", "cursos.json");

async function leerCursos() {
    const data = await fs.readFile(ruta, "utf8");
    return JSON.parse(data);
}

async function guardarCursos(cursos) {
    await fs.writeFile(ruta, JSON.stringify(cursos, null, 2), "utf8");
}

module.exports = { leerCursos, guardarCursos };
