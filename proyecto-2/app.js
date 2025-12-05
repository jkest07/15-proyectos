import express from "express";
import { v4 as uuidv4 } from "uuid";
import { leerArchivo, escribirArchivo } from "./utils/fileManager.js";

const app = express();
app.use(express.json());

// RUTA PRINCIPAL
app.get("/", (req, res) => {
  res.send("API Restaurante – Proyecto 2");
});

// -------------------------------------------
//            ENDPOINTS CRUD
// -------------------------------------------

// 📌 Obtener todas las reservas
app.get("/reservas", (req, res) => {
  const reservas = leerArchivo();
  res.json(reservas);
});

// 📌 Buscar una reserva por ID
app.get("/reservas/:id", (req, res) => {
  const { id } = req.params;
  const reservas = leerArchivo();
  const reserva = reservas.find((r) => r.id === id);

  if (!reserva) {
    return res.status(404).json({ mensaje: "Reserva no encontrada" });
  }

  res.json(reserva);
});

// 📌 Crear una nueva reserva
app.post("/reservas", (req, res) => {
  const { nombre, numeroPersonas, fecha, hora } = req.body;

  if (!nombre || !numeroPersonas || !fecha || !hora) {
    return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
  }

  const reservas = leerArchivo();

  const nuevaReserva = {
    id: uuidv4(),
    nombre,
    numeroPersonas,
    fecha,
    hora,
  };

  reservas.push(nuevaReserva);
  escribirArchivo(reservas);

  res.status(201).json({
    mensaje: "Reserva creada con éxito",
    reserva: nuevaReserva,
  });
});

// 📌 Editar una reserva
app.put("/reservas/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, numeroPersonas, fecha, hora } = req.body;

  const reservas = leerArchivo();
  const indice = reservas.findIndex((r) => r.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: "Reserva no encontrada" });
  }

  reservas[indice] = {
    ...reservas[indice],
    nombre,
    numeroPersonas,
    fecha,
    hora,
  };

  escribirArchivo(reservas);

  res.json({ mensaje: "Reserva actualizada", reserva: reservas[indice] });
});

// 📌 Eliminar una reserva
app.delete("/reservas/:id", (req, res) => {
  const { id } = req.params;

  const reservas = leerArchivo();
  const nuevas = reservas.filter((r) => r.id !== id);

  if (reservas.length === nuevas.length) {
    return res.status(404).json({ mensaje: "Reserva no encontrada" });
  }

  escribirArchivo(nuevas);

  res.json({ mensaje: "Reserva eliminada" });
});

// SERVIDOR
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
