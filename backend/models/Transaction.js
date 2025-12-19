const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  transaction_id: Number,
  booking_id: Number,
  type: String,
  amount: Number,
  status: String,
  transaction_date: Date
});

module.exports = mongoose.model("Transaction", transactionSchema);
