const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  booking_id: Number,
  venue_id: Number,
  sport_id: Number,
  member_id: Number,
  booking_date: Date,
  amount: Number,
  coupon_code: String,
  status: String
});

module.exports = mongoose.model("Booking", bookingSchema);
