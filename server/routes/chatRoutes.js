import express from "express";
import { protectRoute } from "../middlewares/authMiddlewaves.js";
import { processChatMessage, getUserContext } from "../controllers/chatController.js";

const router = express.Router();

// Chat routes
router.post("/message", protectRoute, processChatMessage);
router.get("/context", protectRoute, getUserContext);

export default router;

