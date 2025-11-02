// server/routes/result.routes.js
import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import { getUserResults } from "../controllers/dataAnalyze.controller.js";

const router = express.Router();

// Get user results by ID
router.get("/:userId", protectRoute, getUserResults);

export default router;
