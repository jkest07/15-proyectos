import fs from "fs";
import path from "path";

const rutaBase = path.resolve("data/reservas.json");

export const leerArchivo = () => {
  if (!fs.existsSync(rutaBase)) {
    fs.writeFileSync(rutaBase, "[]", "utf8");
  }

  const data = fs.readFileSync(rutaBase, "utf8");
  return JSON.parse(data);
};

export const escribirArchivo = (data) => {
  fs.writeFileSync(rutaBase, JSON.stringify(data, null, 2), "utf8");
};
