const express = require("express");
const eventosRoutes = require("./routes/eventosRoutes");

const app = express();
app.use(express.json());

app.use("/eventos", eventosRoutes);

app.get("/", (req, res) => {
  res.send("API Proyecto 9 Eventos funcionando");
});


app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});
