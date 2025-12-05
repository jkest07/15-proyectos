const { v4: uuidv4 } = require("uuid");
const { readJSON, writeJSON } = require("../utils/fileManager");

const path = "./data/facturas.json";

// Obtener todas las facturas
exports.getFacturas = (req, res) => {
  const facturas = readJSON(path);
  res.json(facturas);
};

// Crear una factura
exports.createFactura = (req, res) => {
  const facturas = readJSON(path);
  const nuevaFactura = {
    id: uuidv4(),
    cliente: req.body.cliente,
    descripcion: req.body.descripcion,
    total: req.body.total
  };

  facturas.push(nuevaFactura);
  writeJSON(path, facturas);

  res.json({ mensaje: "Factura creada", data: nuevaFactura });
};

// Actualizar factura
exports.updateFactura = (req, res) => {
  const { id } = req.params;
  const facturas = readJSON(path);
  const index = facturas.findIndex(f => f.id === id);

  if (index === -1) return res.status(404).json({ error: "Factura no encontrada" });

  facturas[index] = { ...facturas[index], ...req.body };
  writeJSON(path, facturas);

  res.json({ mensaje: "Factura actualizada", data: facturas[index] });
};

// Eliminar factura
exports.deleteFactura = (req, res) => {
  const { id } = req.params;
  const facturas = readJSON(path);

  const nuevas = facturas.filter(f => f.id !== id);
  writeJSON(path, nuevas);

  res.json({ mensaje: "Factura eliminada" });
};
