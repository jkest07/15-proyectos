const fs = require("fs");

class FileManager {
  constructor(ruta) {
    this.ruta = ruta;
  }

  getAll() {
    if (!fs.existsSync(this.ruta)) return [];
    const data = fs.readFileSync(this.ruta, "utf8");
    return JSON.parse(data || "[]");
  }

  saveAll(data) {
    fs.writeFileSync(this.ruta, JSON.stringify(data, null, 2), "utf8");
  }
}

module.exports = FileManager;
