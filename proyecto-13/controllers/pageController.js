const { v4: uuidv4 } = require('uuid');
const path = require('path');
const file = require('../utils/fileManager');

const ruta = path.join(__dirname, "../data/pages.json");

exports.getPages = (req, res) => {
    res.json(file.leer(ruta));
};

exports.createPage = (req, res) => {
    const pages = file.leer(ruta);
    const nueva = {
        id: uuidv4(),
        ...req.body,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    pages.push(nueva);
    file.guardar(ruta, pages);
    res.json({ mensaje: "Página creada", nueva });
};

exports.updatePage = (req, res) => {
    const pages = file.leer(ruta);
    const { id } = req.params;

    const index = pages.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ mensaje: "No encontrada" });

    pages[index] = { ...pages[index], ...req.body, updatedAt: new Date() };
    file.guardar(ruta, pages);

    res.json({ mensaje: "Página actualizada" });
};

exports.deletePage = (req, res) => {
    const pages = file.leer(ruta);
    const { id } = req.params;

    const filtradas = pages.filter(p => p.id !== id);
    file.guardar(ruta, filtradas);

    res.json({ mensaje: "Página eliminada" });
};
