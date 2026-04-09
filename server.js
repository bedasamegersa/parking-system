const express = require("express");
const app = express();

app.use(express.json());

// Sample parking slots
let slots = [
  { id: 1, status: "free" },
  { id: 2, status: "occupied" },
  { id: 3, status: "free" }
];

// ✅ Root route (IMPORTANT FIX)
app.get("/", (req, res) => {
  res.send("🚗 Parking Management System Running Successfully!");
});

// ✅ Get all parking slots
app.get("/slots", (req, res) => {
  res.json(slots);
});

// ✅ Reserve a slot
app.post("/reserve/:id", (req, res) => {
  const slot = slots.find(s => s.id == req.params.id);

  if (!slot) {
    return res.status(404).json({ message: "Slot not found" });
  }

  if (slot.status === "occupied") {
    return res.json({ message: "Slot already occupied" });
  }

  slot.status = "occupied";

  res.json({
    message: "Slot reserved successfully",
    slot: slot
  });
});

// ✅ Release a slot
app.post("/release/:id", (req, res) => {
  const slot = slots.find(s => s.id == req.params.id);

  if (!slot) {
    return res.status(404).json({ message: "Slot not found" });
  }

  slot.status = "free";

  res.json({
    message: "Slot released successfully",
    slot: slot
  });
});

// Start server
app.listen(4000, () => {
  console.log("🚀 Server running on port 4000");
});