import fs from "fs";

export default {
  leer(ruta) {
    if (!fs.existsSync(ruta)) return [];
    const data = fs.readFileSync(ruta, "utf8");
    return JSON.parse(data || "[]");
  },

  escribir(ruta, contenido) {
    fs.writeFileSync(ruta, JSON.stringify(contenido, null, 2), "utf8");
  }
};
