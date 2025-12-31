const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  item: String,
  amount: Number,
  date: String
});

module.exports = mongoose.model("Expense", expenseSchema);
