const express = require("express");
const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/expenses", expenseRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
