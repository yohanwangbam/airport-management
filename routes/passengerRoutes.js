const express = require("express");
const Passenger = require("../models/Passenger");
const router = express.Router();

// Add Passenger
router.post("/", async (req, res) => {
  try {
    const passenger = new Passenger(req.body);
    await passenger.save();
    res.json(passenger);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Passengers
router.get("/", async (req, res) => {
  try {
    const passengers = await Passenger.find();
    res.json(passengers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;