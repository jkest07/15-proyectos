const { readFile, writeFile } = require("../utils/fileManager");
const Expense = require("../models/Expense");
const { v4: uuidv4 } = require("uuid");

const filePath = "data/expenses.json";

exports.getExpenses = (req, res) => {
    const expenses = readFile(filePath);
    res.json(expenses);
};

exports.createExpense = (req, res) => {
    const { userId, description, amount, date } = req.body;
    const expenses = readFile(filePath);

    const newExpense = new Expense(uuidv4(), userId, description, amount, date);
    expenses.push(newExpense);

    writeFile(filePath, expenses);
    res.json({ message: "Gasto registrado", newExpense });
};
