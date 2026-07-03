import Review from "../models/Review.js";

// GET reviews for a seller
export const getSellerReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ seller: req.params.sellerId })
      .populate("reviewer", "name")
      .populate("item", "title")
      .sort({ createdAt: -1 });

    // Calculate average rating
    const avg = reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    res.json({ reviews, averageRating: avg, totalReviews: reviews.length });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST create review
export const createReview = async (req, res) => {
  try {
    const { sellerId, itemId, rating, comment } = req.body;

    const review = new Review({
      reviewer: req.user.id,
      seller: sellerId,
      item: itemId,
      rating,
      comment,
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};