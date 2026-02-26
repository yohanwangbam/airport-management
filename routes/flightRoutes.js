const express = require("express");
const Flight = require("../models/Flight");
const router = express.Router();

// Add Flight
router.post("/", async (req, res) => {
  try {
    const flight = new Flight(req.body);
    await flight.save();
    res.json(flight);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;