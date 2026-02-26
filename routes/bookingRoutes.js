const express = require("express");
const Booking = require("../models/Booking");
const router = express.Router();

// Create Booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get All Bookings (Populate Relationships)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("passenger")
      .populate("flight");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;