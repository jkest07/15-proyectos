class Expense {
    constructor(id, userId, description, amount, date) {
        this.id = id;
        this.userId = userId;
        this.description = description;
        this.amount = amount;
        this.date = date;
    }
}

module.exports = Expense;
