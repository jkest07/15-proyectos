const fs = require("fs");

module.exports = {
  leer: async (ruta) => {
    if (!fs.existsSync(ruta)) return [];
    const data = await fs.promises.readFile(ruta, "utf8");
    return JSON.parse(data || "[]");
  },

  escribir: async (ruta, data) => {
    await fs.promises.writeFile(ruta, JSON.stringify(data, null, 2), "utf8");
  }
};
