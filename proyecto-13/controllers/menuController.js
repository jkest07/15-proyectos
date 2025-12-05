const { v4: uuidv4 } = require('uuid');
const path = require('path');
const file = require('../utils/fileManager');

const ruta = path.join(__dirname, "../data/menus.json");

exports.getMenus = (req, res) => {
    res.json(file.leer(ruta));
};

exports.createMenu = (req, res) => {
    const menus = file.leer(ruta);
    const nuevo = {
        id: uuidv4(),
        ...req.body
    };
    menus.push(nuevo);
    file.guardar(ruta, menus);
    res.json({ mensaje: "Menú creado", nuevo });
};

exports.updateMenu = (req, res) => {
    const menus = file.leer(ruta);
    const { id } = req.params;

    const index = menus.findIndex(m => m.id === id);
    if (index === -1) return res.status(404).json({ mensaje: "No encontrado" });

    menus[index] = { ...menus[index], ...req.body };
    file.guardar(ruta, menus);

    res.json({ mensaje: "Menú actualizado" });
};

exports.deleteMenu = (req, res) => {
    const menus = file.leer(ruta);
    const { id } = req.params;

    const filtrados = menus.filter(m => m.id !== id);
    file.guardar(ruta, filtrados);

    res.json({ mensaje: "Menú eliminado" });
};
