import express from "express";

import vehiclesRoutes from "./routes/vehicles.routes.js";
import maintenanceRoutes from "./routes/maintenance.routes.js";
import fuelRoutes from "./routes/fuel.routes.js";

const app = express();
app.use(express.json());

// Rutas principales
app.use("/vehicles", vehiclesRoutes);
app.use("/maintenance", maintenanceRoutes);
app.use("/fuel", fuelRoutes);

const PORT = 3000;


app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
