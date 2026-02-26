require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

console.log("Starting server...");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

app.use("/passengers", require("./routes/passengerRoutes"));
app.use("/flights", require("./routes/flightRoutes"));
app.use("/bookings", require("./routes/bookingRoutes"));

app.get("/", (req, res) => {
  res.send("Airport Management System Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});