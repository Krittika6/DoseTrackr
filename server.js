import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cron from "node-cron";              // ✅ NEW: for scheduled tasks
import Medicine from "./models/Medicine.js"; // ✅ NEW: import your model
import medicineRoutes from "./routes/medicineRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/medicine", medicineRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// ✅ Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

app.get("/", (req, res) => {
  res.send("DoseTrackr Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// ✅ CRON JOB: Reset all takenStatus at 4:00 AM IST daily
cron.schedule(
  "0 4 * * *",
  async () => {
    try {
      console.log("🕓 Running daily medicine reset (4:00 AM IST)...");

      // 🚀 Bulk update (faster & efficient)
      const result = await Medicine.updateMany(
        {},
        { $set: { "takenStatus.$[].taken": false } }
      );

      console.log(`✅ Reset complete — ${result.modifiedCount} medicines updated`);
    } catch (error) {
      console.error("❌ Error during daily reset:", error);
    }
  },
  {
    scheduled: true,
    timezone: "Asia/Kolkata", // 🇮🇳 ensures 4 AM IST daily
  }
);
