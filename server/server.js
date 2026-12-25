
import "dotenv/config";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import dsaRoutes from "./routes/dsaRoutes.js";
import aptitudeRoutes from "./routes/aptitudeRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dsa", dsaRoutes);
app.use("/api/aptitude", aptitudeRoutes);
app.use("/api/companies", companyRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
  });
});

// Root API index
app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to CodeToCareer REST API — From coding practice to employment",
    endpoints: [
      "/api/auth",
      "/api/jobs",
      "/api/applications",
      "/api/dsa",
      "/api/aptitude",
      "/api/companies",
      "/api/health",
    ],
  });
});

// Connect to MongoDB & Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `[Server] CodeToCareer API running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error("[MongoDB] Connection error:", error.message);
    process.exit(1);
  }
};

startServer();
