const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  member_id: Number,
  name: String,
  status: String,
  is_trial_user: Boolean,
  converted_from_trial: Boolean,
  join_date: Date
});

module.exports = mongoose.model("Member", memberSchema);
