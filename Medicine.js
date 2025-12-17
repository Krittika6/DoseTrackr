// backend/models/Medicine.js
// backend/models/Medicine.js
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  dosage: {
    type: String,
    required: true,
  },
  frequency: {
    type: String,
    required: true,
  },
  times: {
    type: [String], // e.g. ["09:00", "21:00"]
    required: true,
  },
  takenStatus: {
    type: [
      {
        time: String, // which dose time
        taken: { type: Boolean, default: false },
      },
    ],
    default: [],
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  lifelong: {
    type: Boolean,
    default: false,
  },
  dateAdded: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Medicine", medicineSchema);



