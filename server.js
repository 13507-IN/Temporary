// /server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import proposalRoutes from "./routes/proposalRoutes.js";
import { analyzeProposalAdvanced } from "./services/aiAnalysis.js";
import path from "path";
import fs from "fs";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Ensure uploads folder exists and serve it statically
const uploadsDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use("/uploads", express.static(uploadsDir));

mongoose
  .connect(process.env.MONGO_URI, { dbName: "GrantMind" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Note: AI model initialization is performed on-demand inside services to avoid heavy downloads
// at server startup which can fail in constrained environments.

// Routes
app.use("/api", proposalRoutes);

// Run server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
