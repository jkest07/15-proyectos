const express = require('express');
const app = express();

const pageRoutes = require('./routes/pageRoutes');
const menuRoutes = require('./routes/menuRoutes');

app.use(express.json());

app.use('/pages', pageRoutes);
app.use('/menus', menuRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando");
});


app.listen(3000, () => {
    console.log("Servidor CMS ejecutándose en http://localhost:3000");
});
