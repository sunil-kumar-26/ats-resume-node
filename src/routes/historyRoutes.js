import { Router } from "express";
import {
  getHistory,
  deleteHistoryItem,
  detailHistory,
} from "../controllers/historyController.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/history", authenticate, getHistory);
router.get("/history/:id", authenticate, detailHistory);
router.delete("/history/:id", authenticate, deleteHistoryItem);

export default router;