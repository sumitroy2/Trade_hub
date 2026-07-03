import express from "express";
import { getMyChats, getChatMessages, sendMessage } from "../controllers/chatController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getMyChats);
router.get("/:id/messages", authMiddleware, getChatMessages);
router.post("/send", authMiddleware, sendMessage);

export default router;