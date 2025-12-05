const express = require("express");
const app = express();
const donacionesRoutes = require("./routes/donacionesRoutes");

app.use(express.json());
app.use("/donaciones", donacionesRoutes);



const PORT = 3000;

app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
