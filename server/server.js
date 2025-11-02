import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectToMongoDB from "./db/connectToMongoDB.js";

import authRoutes from "./routes/auth.routes.js";
import dataAnalyzeRoutes from "./routes/dataAnalyze.routes.js";
import resultRoutes from "./routes/result.routes.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect MongoDB
connectToMongoDB();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",  // frontend URL
  credentials: true,                // allow cookies or auth headers
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/data", dataAnalyzeRoutes);
app.use("/api/result", resultRoutes);

// Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
