import Record from "../models/record.model.js";

export const getSummary = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" }
      }
    }
  ]);

  let income = 0, expense = 0;

  result.forEach(r => {
    if (r._id === "income") income = r.total;
    else expense = r.total;
  });

  return {
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense
  };
};

export const getCategoryWise = async () => {
  return Record.aggregate([
    { $match: { isDeleted: false, type: "expense" } },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ]);
};