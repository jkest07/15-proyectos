const { readFile, writeFile } = require("../utils/fileManager");
const User = require("../models/User");
const { v4: uuidv4 } = require("uuid");

const filePath = "data/users.json";

exports.getUsers = (req, res) => {
    const users = readFile(filePath);
    res.json(users);
};

exports.createUser = (req, res) => {
    const { name, email } = req.body;
    const users = readFile(filePath);

    const newUser = new User(uuidv4(), name, email);
    users.push(newUser);

    writeFile(filePath, users);
    res.json({ message: "Usuario creado", newUser });
};
