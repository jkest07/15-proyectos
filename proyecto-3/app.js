const express = require("express");
const FileManager = require("./utils/fileManager");

const app = express();
app.use(express.json());

const librosFM = new FileManager("./data/libros.json");
const usuariosFM = new FileManager("./data/usuarios.json");
const prestamosFM = new FileManager("./data/prestamos.json");

/* ---------------------- LIBROS ---------------------- */

// Obtener todos los libros
app.get("/libros", (req, res) => {
    res.json(librosFM.obtenerDatos());
});

// Agregar libro
app.post("/libros", (req, res) => {
    const libros = librosFM.obtenerDatos();
    const nuevoLibro = {
        id: libros.length + 1,
        titulo: req.body.titulo,
        autor: req.body.autor,
        disponible: true
    };
    libros.push(nuevoLibro);
    librosFM.guardarDatos(libros);
    res.json(nuevoLibro);
});

/* ---------------------- USUARIOS ---------------------- */

// Obtener usuarios
app.get("/usuarios", (req, res) => {
    res.json(usuariosFM.obtenerDatos());
});

// Agregar usuario
app.post("/usuarios", (req, res) => {
    const usuarios = usuariosFM.obtenerDatos();
    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre: req.body.nombre
    };
    usuarios.push(nuevoUsuario);
    usuariosFM.guardarDatos(usuarios);
    res.json(nuevoUsuario);
});

/* ---------------------- PRÉSTAMOS ---------------------- */

// Realizar préstamo
app.post("/prestamos", (req, res) => {
    const prestamos = prestamosFM.obtenerDatos();
    const libros = librosFM.obtenerDatos();

    const libro = libros.find(l => l.id === req.body.idLibro);

    if (!libro) return res.status(404).json({ mensaje: "Libro no existe" });
    if (!libro.disponible) return res.status(400).json({ mensaje: "Libro no disponible" });

    libro.disponible = false;
    librosFM.guardarDatos(libros);

    const nuevoPrestamo = {
        id: prestamos.length + 1,
        idLibro: req.body.idLibro,
        idUsuario: req.body.idUsuario,
        fecha: new Date().toISOString()
    };

    prestamos.push(nuevoPrestamo);
    prestamosFM.guardarDatos(prestamos);

    res.json(nuevoPrestamo);
});

// Devolución de un libro
app.post("/devoluciones", (req, res) => {
    const libros = librosFM.obtenerDatos();
    const prestamos = prestamosFM.obtenerDatos();

    const prestamo = prestamos.find(p => p.id === req.body.idPrestamo);

    if (!prestamo) return res.status(404).json({ mensaje: "Préstamo no existe" });

    const libro = libros.find(l => l.id === prestamo.idLibro);
    libro.disponible = true;
    librosFM.guardarDatos(libros);

    res.json({ mensaje: "Libro devuelto correctamente" });
});

/* ---------------------- RUTA RAÍZ ---------------------- */

app.get("/", (req, res) => {
    res.send("API de Biblioteca funcionando. Usa /libros, /usuarios, /prestamos, /devoluciones");
});

/* ---------------------- SERVIDOR ---------------------- */

app.listen(3000, () => {
    console.log("Servidor Biblioteca ejecutándose en puerto 3000 → http://localhost:3000");
});
