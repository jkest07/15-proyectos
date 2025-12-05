const { v4: uuid } = require("uuid");
const file = require("../utils/fileManager");

const surveysPath = "./src/data/surveys.json";

// Obtener todas las encuestas
exports.getSurveys = async (req, res) => {
  const surveys = await file.leer(surveysPath);
  res.json(surveys);
};

// Crear encuesta
exports.createSurvey = async (req, res) => {
  const surveys = await file.leer(surveysPath);
  const nueva = {
    id: uuid(),
    ...req.body,
    createdAt: new Date().toISOString(),
    responseCount: 0
  };

  surveys.push(nueva);
  await file.escribir(surveysPath, surveys);

  res.status(201).json(nueva);
};

// Actualizar encuesta
exports.updateSurvey = async (req, res) => {
  const { id } = req.params;
  const surveys = await file.leer(surveysPath);
  const index = surveys.findIndex(s => s.id === id);

  if (index === -1) return res.status(404).json({ mensaje: "Encuesta no encontrada" });

  surveys[index] = { ...surveys[index], ...req.body };

  await file.escribir(surveysPath, surveys);
  res.json(surveys[index]);
};

// Eliminar encuesta
exports.deleteSurvey = async (req, res) => {
  const { id } = req.params;
  const surveys = await file.leer(surveysPath);

  const filtradas = surveys.filter(s => s.id !== id);
  await file.escribir(surveysPath, filtradas);

  res.json({ mensaje: "Encuesta eliminada" });
};
