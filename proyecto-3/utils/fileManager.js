const fs = require("fs");

class FileManager {
    constructor(ruta) {
        this.ruta = ruta;
        if (!fs.existsSync(ruta)) {
            fs.writeFileSync(ruta, "[]", "utf8");
        }
    }

    obtenerDatos() {
        return JSON.parse(fs.readFileSync(this.ruta, "utf8"));
    }

    guardarDatos(data) {
        fs.writeFileSync(this.ruta, JSON.stringify(data, null, 2));
    }
}

module.exports = FileManager;
