const mongoose = require("mongoose");

const venueSchema = new mongoose.Schema({
  venue_id: Number,
  name: String,
  location: String
});

module.exports = mongoose.model("Venue", venueSchema);
