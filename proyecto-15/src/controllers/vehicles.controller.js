import { v4 as uuid } from "uuid";
import file from "../utils/fileManager.js";

const RUTA = "./src/data/vehicles.json";

export const getVehicles = (req, res) => {
  res.json(file.leer(RUTA));
};

export const getVehicle = (req, res) => {
  const vehiculos = file.leer(RUTA);
  const encontrado = vehiculos.find(v => v.id === req.params.id);
  if (!encontrado) return res.status(404).json({ mensaje: "No encontrado" });
  res.json(encontrado);
};

export const createVehicle = (req, res) => {
  const vehiculos = file.leer(RUTA);
  const nuevo = { id: uuid(), ...req.body };
  vehiculos.push(nuevo);
  file.escribir(RUTA, vehiculos);
  res.json({ mensaje: "Vehículo agregado", data: nuevo });
};

export const updateVehicle = (req, res) => {
  const vehiculos = file.leer(RUTA);
  const index = vehiculos.findIndex(v => v.id === req.params.id);
  if (index === -1) return res.status(404).json({ mensaje: "No encontrado" });

  vehiculos[index] = { ...vehiculos[index], ...req.body };
  file.escribir(RUTA, vehiculos);

  res.json({ mensaje: "Vehículo actualizado" });
};

export const deleteVehicle = (req, res) => {
  const vehiculos = file.leer(RUTA);
  const nuevos = vehiculos.filter(v => v.id !== req.params.id);
  file.escribir(RUTA, nuevos);
  res.json({ mensaje: "Vehículo eliminado" });
};
