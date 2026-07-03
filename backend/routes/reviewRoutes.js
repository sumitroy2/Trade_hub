import express from "express";
import { getSellerReviews, createReview } from "../controllers/reviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:sellerId", getSellerReviews);
router.post("/", authMiddleware, createReview);

export default router;