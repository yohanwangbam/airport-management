const mongoose = require("mongoose");

const PassengerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Passenger", PassengerSchema);