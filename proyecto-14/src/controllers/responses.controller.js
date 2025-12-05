const { v4: uuid } = require("uuid");
const file = require("../utils/fileManager");

const responsesPath = "./src/data/responses.json";
const surveysPath = "./src/data/surveys.json";

// Obtener respuestas por encuesta
exports.getResponsesBySurvey = async (req, res) => {
  const { surveyId } = req.params;
  const responses = await file.leer(responsesPath);

  const filtradas = responses.filter(r => r.surveyId === surveyId);
  res.json(filtradas);
};

// Crear respuesta
exports.submitResponse = async (req, res) => {
  const responses = await file.leer(responsesPath);
  const surveys = await file.leer(surveysPath);

  const { surveyId } = req.params;
  const encuesta = surveys.find(s => s.id === surveyId);

  if (!encuesta)
    return res.status(404).json({ mensaje: "Encuesta no encontrada" });

  const nueva = {
    id: uuid(),
    surveyId,
    respondentId: req.body.respondentId || uuid(),
    respondentEmail: req.body.respondentEmail || null,
    answers: req.body.answers,
    submittedAt: new Date().toISOString(),
    completionTime: req.body.completionTime || 0
  };

  responses.push(nueva);
  encuesta.responseCount++;

  await file.escribir(responsesPath, responses);
  await file.escribir(surveysPath, surveys);

  res.status(201).json(nueva);
};
