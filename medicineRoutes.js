// backend/routes/medicineRoutes.js
import express from "express";
import Medicine from "../models/Medicine.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ TEST ROUTE
router.get("/test", (req, res) => res.send("✅ Medicine route is working"));

// ✅ Add a new medicine
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { name, dosage, frequency, times, startDate, endDate, lifelong } = req.body;

if (!name || !dosage || !frequency || !times || times.length === 0) {
  return res.status(400).json({ message: "Missing required fields" });
}

const medicineData = {
  userId: req.user.id,
  name,
  dosage,
  frequency,
  times, // ✅ array of times
  startDate: lifelong ? new Date() : new Date(startDate),
  endDate: lifelong ? null : new Date(endDate),
  lifelong: lifelong || false,
};
// Initialize takenStatus (same length as times)
medicineData.takenStatus = times.map((t) => ({ time: t, taken: false }));
    const newMedicine = new Medicine(medicineData);
    await newMedicine.save();

    console.log("✅ Medicine added:", newMedicine);
    res.status(201).json(newMedicine);
  } catch (error) {
    console.error("❌ Error adding medicine:", error);
    res.status(500).json({ message: "Server error while adding medicine" });
  }
});



// ✅ Get all medicines for the logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const medicines = await Medicine.find({ userId: req.user.id });
    res.json(medicines);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching medicines" });
  }
});

// ✅ Delete a medicine by ID
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting medicine" });
  }
});
// ✅ Mark medicine as taken for today
router.patch("/mark/:id", authMiddleware, async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0]; // only date part
    const med = await Medicine.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { lastTakenDate: today },
      { new: true }
    );

    if (!med) return res.status(404).json({ message: "Medicine not found" });
    res.json({ message: "Medicine marked as taken", medicine: med });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to mark as taken" });
  }
});
// ✅ Mark a specific dose time as taken or untaken
router.patch("/mark/:id/:time", authMiddleware, async (req, res) => {
  try {
    const { id, time } = req.params;

    const medicine = await Medicine.findOne({ _id: id, userId: req.user.id });
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });

    // Toggle the 'taken' status for that time
    medicine.takenStatus = medicine.takenStatus.map((dose) =>
      dose.time === time ? { ...dose, taken: !dose.taken } : dose
    );

    await medicine.save();
    res.json({ message: "Dose status updated", medicine });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating dose status" });
  }
});


export default router;





