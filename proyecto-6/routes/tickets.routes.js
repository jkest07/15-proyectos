import { Router } from "express";
import { v4 as uuid } from "uuid";
import { readFile, writeFile } from "../utils/fileManager.js";

const router = Router();

// GET - listar todos los tickets
router.get("/", (req, res) => {
    const tickets = readFile();
    res.json(tickets);
});

// GET - obtener ticket por id
router.get("/:id", (req, res) => {
    const tickets = readFile();
    const ticket = tickets.find(t => t.id === req.params.id);

    if (!ticket) return res.status(404).json({ msg: "Ticket no encontrado" });

    res.json(ticket);
});

// POST - crear ticket
router.post("/", (req, res) => {
    const { usuario, asunto, descripcion } = req.body;

    const nuevoTicket = {
        id: uuid(),
        usuario,
        asunto,
        descripcion,
        estado: "abierto",
        fecha: new Date().toISOString()
    };

    const tickets = readFile();
    tickets.push(nuevoTicket);
    writeFile(tickets);

    res.status(201).json(nuevoTicket);
});

// PUT - actualizar ticket
router.put("/:id", (req, res) => {
    const { asunto, descripcion, estado } = req.body;

    const tickets = readFile();
    const index = tickets.findIndex(t => t.id === req.params.id);

    if (index === -1) return res.status(404).json({ msg: "Ticket no encontrado" });

    tickets[index] = {
        ...tickets[index],
        asunto: asunto || tickets[index].asunto,
        descripcion: descripcion || tickets[index].descripcion,
        estado: estado || tickets[index].estado
    };

    writeFile(tickets);
    res.json({ msg: "Ticket actualizado", ticket: tickets[index] });
});

// DELETE - eliminar ticket
router.delete("/:id", (req, res) => {
    const tickets = readFile();
    const filtrados = tickets.filter(t => t.id !== req.params.id);

    if (filtrados.length === tickets.length)
        return res.status(404).json({ msg: "Ticket no encontrado" });

    writeFile(filtrados);
    res.json({ msg: "Ticket eliminado" });
});

export default router;
