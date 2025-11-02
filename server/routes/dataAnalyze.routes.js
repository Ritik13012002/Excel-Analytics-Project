// server/routes/dataAnalyze.routes.js
import express from "express";
import multer from "multer";
import { analyzeExcel, getUserResults } from "../controllers/dataAnalyze.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

// Temporary upload folder
const upload = multer({ dest: "uploads/" });

// POST: Analyze Excel file
router.post("/analyze", protectRoute, upload.single("file"), analyzeExcel);

// GET: Fetch user's analysis history
router.get("/history", protectRoute, getUserResults);

export default router;
