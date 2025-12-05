const express = require("express");
const { v4: uuidv4 } = require("uuid");
const FileManager = require("./utils/fileManager");

const app = express();
app.use(express.json());

const productosDB = new FileManager("data/productos.json");

// GET — Lista productos
app.get("/productos", (req, res) => {
    const productos = productosDB.read();
    res.json(productos);
});

// GET — Producto por ID
app.get("/productos/:id", (req, res) => {
    const productos = productosDB.read();
    const producto = productos.find(p => p.id === req.params.id);

    if (!producto) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    res.json(producto);
});

// POST — Crear producto
app.post("/productos", (req, res) => {
    const { nombre, precio, stock } = req.body;

    if (!nombre || !precio || !stock) {
        return res.status(400).json({ mensaje: "Faltan campos obligatorios" });
    }

    const nuevoProducto = {
        id: uuidv4(),
        nombre,
        precio,
        stock
    };

    const productos = productosDB.read();
    productos.push(nuevoProducto);
    productosDB.write(productos);

    res.status(201).json(nuevoProducto);
});

// PUT — Editar producto
app.put("/productos/:id", (req, res) => {
    const productos = productosDB.read();
    const index = productos.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    productos[index] = { ...productos[index], ...req.body };
    productosDB.write(productos);

    res.json(productos[index]);
});

// DELETE — Eliminar producto
app.delete("/productos/:id", (req, res) => {
    const productos = productosDB.read();
    const nuevos = productos.filter(p => p.id !== req.params.id);

    if (productos.length === nuevos.length) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    productosDB.write(nuevos);

    res.json({ mensaje: "Producto eliminado" });
});

// Servidor
app.get("/", (req, res) => {
    res.send("API funcionando correctamente");
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en http://localhost:3000");
});
