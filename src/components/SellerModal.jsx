import { useEffect, useState } from "react";
import axios from "axios";

function SellerModal({ sellerId, sellerName, sellerLocation, onClose }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`https://tradehub-production.up.railway.app/api/reviews/${sellerId}`)
      .then((res) => setData(res.data))
      .catch(console.error);
  }, [sellerId]);

  const initials = sellerName
    ? sellerName.split(" ").map((n) => n[0]).join("").toUpperCase()
    : "?";

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = data?.reviews.filter((r) => r.rating === star).length || 0;
    const total = data?.totalReviews || 1;
    return { star, count, percent: Math.round((count / total) * 100) };
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box seller-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <h2 className="modal-title">Seller Profile</h2>

        <div className="seller-header">
          <div className="seller-avatar">{initials}</div>
          <div>
            <div className="seller-name">{sellerName}</div>
            <div className="seller-loc">{sellerLocation}</div>
            <div className="seller-rating">
              {"★".repeat(Math.round(data?.averageRating || 0))}
              {"☆".repeat(5 - Math.round(data?.averageRating || 0))}
              <span> {data?.averageRating} ({data?.totalReviews} reviews)</span>
            </div>
          </div>
        </div>

        <div className="rating-breakdown">
          <h3>Rating Breakdown</h3>
          {ratingBreakdown.map(({ star, count, percent }) => (
            <div className="rating-row" key={star}>
              <span>{star}★</span>
              <div className="rating-bar">
                <div className="rating-fill" style={{ width: `${percent}%` }} />
              </div>
              <span>{count}</span>
            </div>
          ))}
        </div>

        <div className="reviews-list">
          <h3>Reviews ({data?.totalReviews || 0})</h3>
          {data?.reviews.map((r, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <span className="review-author">{r.reviewer?.name}</span>
                <span className="review-stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
              </div>
              {r.item && <div className="review-item">Item: {r.item.title}</div>}
              <div className="review-comment">{r.comment}</div>
              <div className="review-date">{new Date(r.createdAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SellerModal;