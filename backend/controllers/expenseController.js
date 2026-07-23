const Expense = require("../models/Expense");

const getExpenses = async (req, res) => {

  const expenses =
    await Expense.find({
      user: req.user.id
    });

  res.json(expenses);
};

const addExpense = async (req, res) => {

  const expense =
    await Expense.create({

      user: req.user.id,

      title: req.body.title,

      amount: req.body.amount,

      category: req.body.category
    });

  res.status(201).json(expense);
};

const deleteExpense = async (req, res) => {

  await Expense.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Deleted"
  });
};

module.exports = {
  getExpenses,
  addExpense,
  deleteExpense
};