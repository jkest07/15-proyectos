const { v4: uuid } = require("uuid");
const FileManager = require("../utils/fileManager");

const manager = new FileManager("data/eventos.json");

function listarEventos(req, res) {
  const eventos = manager.getAll();
  res.json(eventos);
}

function crearEvento(req, res) {
  const { nombre, fecha, capacidad } = req.body;

  const nuevoEvento = {
    id: uuid(),
    nombre,
    fecha,
    capacidad,
    disponibles: capacidad,
    ticketsVendidos: 0
  };

  const eventos = manager.getAll();
  eventos.push(nuevoEvento);
  manager.saveAll(eventos);

  res.json({ mensaje: "Evento creado", evento: nuevoEvento });
}

function venderTicket(req, res) {
  const { id } = req.params;

  const eventos = manager.getAll();
  const evento = eventos.find(e => e.id === id);

  if (!evento) return res.status(404).json({ error: "Evento no encontrado" });

  if (evento.disponibles <= 0)
    return res.status(400).json({ error: "No hay tickets disponibles" });

  evento.disponibles -= 1;
  evento.ticketsVendidos += 1;

  manager.saveAll(eventos);

  res.json({ mensaje: "Ticket vendido", evento });
}

module.exports = { listarEventos, crearEvento, venderTicket };
