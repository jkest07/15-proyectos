const { v4: uuidv4 } = require("uuid");
const file = require("../utils/fileManager");

exports.getPosts = (req, res) => {
    const posts = file.readJSON();
    res.json(posts);
};

exports.createPost = (req, res) => {
    const posts = file.readJSON();
    const nuevoPost = {
        id: uuidv4(),
        titulo: req.body.titulo,
        contenido: req.body.contenido,
        autor: req.body.autor,
        fecha: new Date()
    };
    posts.push(nuevoPost);
    file.writeJSON(posts);
    res.json({ mensaje: "Post creado", post: nuevoPost });
};

exports.updatePost = (req, res) => {
    const { id } = req.params;
    const posts = file.readJSON();
    const index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: "Post no encontrado" });
    }

    posts[index] = { ...posts[index], ...req.body };
    file.writeJSON(posts);

    res.json({ mensaje: "Post actualizado", post: posts[index] });
};

exports.deletePost = (req, res) => {
    const { id } = req.params;
    const posts = file.readJSON();
    const nuevosPosts = posts.filter(p => p.id !== id);

    file.writeJSON(nuevosPosts);

    res.json({ mensaje: "Post eliminado" });
};
