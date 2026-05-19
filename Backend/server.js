import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// =========================
// ROUTES
// =========================

// Auth
import authRoutes from "./src/routes/auth.routes.js";
app.use("/api/auth", authRoutes);

// Jobs
import jobRoutes from "./src/routes/job.routes.js";
app.use("/api/jobs", jobRoutes);

// SmartCard
import smartCardRoutes from "./src/routes/smartcard.routes.js";
app.use("/api/smartcard", smartCardRoutes);

// Matching Engine
import matchRoutes from "./src/routes/match.routes.js";
app.use("/api/match", matchRoutes);

// Recruiter Submissions
import recruiterRoutes from "./src/routes/recruiter.routes.js";
app.use("/api/recruiter", recruiterRoutes);

// =========================
// SERVER START
// =========================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
