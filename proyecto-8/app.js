const express = require("express");
const app = express();
const facturasRoutes = require("./routes/facturasRoutes");

app.use(express.json());
app.use("/api/facturas", facturasRoutes);

app.get("/", (req, res) => {
  res.send("API de Facturación funcionando. Usa /api/facturas");
});



app.listen(3000, () => console.log("Servidor iniciado en http://localhost:3000"));