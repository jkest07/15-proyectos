const express = require("express");
const surveysRoutes = require("./routes/surveys.routes");
const responsesRoutes = require("./routes/responses.routes");

const app = express();
app.use(express.json());

app.use("/api/surveys", surveysRoutes);
app.use("/api/responses", responsesRoutes);

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
