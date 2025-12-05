import express from "express";
import ticketsRouter from "./routes/tickets.routes.js";

const app = express();

app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("API de Tickets funcionando 🚀");
});

// Rutas
app.use("/tickets", ticketsRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
