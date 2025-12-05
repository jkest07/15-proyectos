const { v4: uuid } = require("uuid");
const FileManager = require("../utils/fileManager");
const donacionesDB = new FileManager("data/donaciones.json");

exports.getDonaciones = (req, res) => {
    const donaciones = donacionesDB.read();
    res.json(donaciones);
};

exports.createDonacion = (req, res) => {
    const donaciones = donacionesDB.read();
    const nueva = {
        id: uuid(),
        nombre: req.body.nombre,
        monto: req.body.monto,
        fecha: new Date().toISOString()
    };

    donaciones.push(nueva);
    donacionesDB.write(donaciones);

    res.json({ mensaje: "Donación registrada", data: nueva });
};

exports.updateDonacion = (req, res) => {
    const { id } = req.params;
    const donaciones = donacionesDB.read();
    const index = donaciones.findIndex(d => d.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Donación no encontrada" });
    }

    donaciones[index] = { ...donaciones[index], ...req.body };
    donacionesDB.write(donaciones);

    res.json({ mensaje: "Donación actualizada", data: donaciones[index] });
};

exports.deleteDonacion = (req, res) => {
    const { id } = req.params;
    let donaciones = donacionesDB.read();

    const existe = donaciones.some(d => d.id === id);
    if (!existe) {
        return res.status(404).json({ error: "Donación no encontrada" });
    }

    donaciones = donaciones.filter(d => d.id !== id);
    donacionesDB.write(donaciones);

    res.json({ mensaje: "Donación eliminada" });
};
