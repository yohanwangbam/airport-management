const mongoose = require("mongoose");

const FlightSchema = new mongoose.Schema({
  source: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  departureTime: {
    type: Date,
    required: true
  },
  arrivalTime: {
    type: Date,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Flight", FlightSchema);