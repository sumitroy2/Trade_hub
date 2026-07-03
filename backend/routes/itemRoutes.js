import express from "express";
import { getItems, getItemById, createItem, deleteItem } from "../controllers/itemController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", authMiddleware, createItem);
router.delete("/:id", authMiddleware, deleteItem);

export default router;