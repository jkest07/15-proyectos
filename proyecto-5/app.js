const express = require("express");
const { leerCursos, guardarCursos } = require("./utils/fileManager");

const app = express();
app.use(express.json());

// Obtener todos los cursos
app.get("/cursos", async (req, res) => {
    const cursos = await leerCursos();
    res.json(cursos);
});

// Obtener un curso por ID
app.get("/cursos/:id", async (req, res) => {
    const cursos = await leerCursos();
    const curso = cursos.find(c => c.id === parseInt(req.params.id));

    if (!curso) return res.status(404).json({ mensaje: "Curso no encontrado" });

    res.json(curso);
});

// Crear un nuevo curso
app.post("/cursos", async (req, res) => {
    const { titulo, descripcion, duracion } = req.body;

    if (!titulo || !descripcion || !duracion)
        return res.status(400).json({ mensaje: "Faltan datos" });

    const cursos = await leerCursos();
    const nuevo = {
        id: cursos.length ? cursos[cursos.length - 1].id + 1 : 1,
        titulo,
        descripcion,
        duracion
    };

    cursos.push(nuevo);
    await guardarCursos(cursos);

    res.status(201).json(nuevo);
});

// Actualizar curso
app.put("/cursos/:id", async (req, res) => {
    const cursos = await leerCursos();
    const id = parseInt(req.params.id);
    const index = cursos.findIndex(c => c.id === id);

    if (index === -1) 
        return res.status(404).json({ mensaje: "Curso no encontrado" });

    cursos[index] = { ...cursos[index], ...req.body };
    await guardarCursos(cursos);

    res.json(cursos[index]);
});

// Eliminar curso
app.delete("/cursos/:id", async (req, res) => {
    const cursos = await leerCursos();
    const id = parseInt(req.params.id);
    const nuevosCursos = cursos.filter(c => c.id !== id);

    if (cursos.length === nuevosCursos.length)
        return res.status(404).json({ mensaje: "Curso no encontrado" });

    await guardarCursos(nuevosCursos);

    res.json({ mensaje: "Curso eliminado" });
});

// Servidor
app.get("/", (req, res) => {
    res.send("API funcionando correctamente");
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en http://localhost:3000");
});
