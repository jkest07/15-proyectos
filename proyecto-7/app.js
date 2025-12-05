const express = require("express");
const app = express();
const blogRoutes = require("./routes/blogRoutes");

app.use(express.json());
app.use("/posts", blogRoutes);

app.get("/", (req, res) => {
    res.send("API del Blog funcionando");
});


app.listen(3000, () => console.log("Servidor iniciado en http://localhost:3000"));
