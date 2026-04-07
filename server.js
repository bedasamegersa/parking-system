const express = require("express");
const app = express();

app.use(express.json());

// Parking slots data
let slots = [
  { id: 1, status: "free" },
  { id: 2, status: "occupied" },
  { id: 3, status: "free" }
];

// Get all slots
app.get("/slots", (req, res) => {
  res.json(slots);
});

// Reserve a slot
app.post("/reserve/:id", (req, res) => {
  const slot = slots.find(s => s.id == req.params.id);

  if (!slot) {
    return res.status(404).json({ message: "Slot not found" });
  }

  if (slot.status === "occupied") {
    return res.json({ message: "Slot already occupied" });
  }

  slot.status = "occupied";
  res.json({ message: "Slot reserved successfully" });
});

app.listen(4000, () => {
  console.log("Parking server running on port 4000");
});