import { v4 as uuid } from "uuid";
import file from "../utils/fileManager.js";

const RUTA = "./src/data/fuel.json";

export const getFuelRecords = (req, res) => {
  res.json(file.leer(RUTA));
};

export const addFuelRecord = (req, res) => {
  const data = file.leer(RUTA);
  const nuevo = { id: uuid(), ...req.body };
  data.push(nuevo);
  file.escribir(RUTA, data);
  res.json({ mensaje: "Registro de combustible agregado", data: nuevo });
};
