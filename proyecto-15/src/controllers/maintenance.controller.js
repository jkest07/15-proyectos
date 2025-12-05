import { v4 as uuid } from "uuid";
import file from "../utils/fileManager.js";

const RUTA = "./src/data/maintenance.json";

export const getMaintenance = (req, res) => {
  res.json(file.leer(RUTA));
};

export const createMaintenance = (req, res) => {
  const data = file.leer(RUTA);
  const nuevo = { id: uuid(), ...req.body };
  data.push(nuevo);
  file.escribir(RUTA, data);
  res.json({ mensaje: "Mantenimiento agregado", data: nuevo });
};
