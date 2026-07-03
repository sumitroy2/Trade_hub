import { useState } from "react";
import SellerModal from "./SellerModal";

function ItemModal({ item, onClose }) {
  const [showSeller, setShowSeller] = useState(false);

  if (!item) return null;

  const categoryEmoji = {
    Electronics: "📱", Fashion: "👗", Books: "📚",
    Gaming: "🎮", Furniture: "🛋️", Sports: "⚽", Others: "📦",
  };

  const conditionColor = {
    "Like New": "#16a34a", Good: "#2563eb", Fair: "#d97706", Poor: "#dc2626",
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>✕</button>

          <h2 className="modal-title">{item.title}</h2>

          <div className="modal-img">
            {item.images && item.images[0] ? (
              <img src={item.images[0]} alt={item.title} />
            ) : (
              <span style={{ fontSize: "64px" }}>{categoryEmoji[item.category] || "📦"}</span>
            )}
          </div>

          <div className="modal-price">₹{item.price.toLocaleString()}</div>

          <div className="modal-tags">
            <span className="tag-category">{item.category}</span>
            <span className="tag-condition" style={{ color: conditionColor[item.condition] }}>
              {item.condition}
            </span>
            <span className="tag-location">📍 {item.seller?.location || item.location}</span>
          </div>

          <p className="modal-desc">{item.description}</p>

          <div className="modal-seller">
            Seller:{" "}
            <span className="seller-link" onClick={() => setShowSeller(true)}>
              {item.seller?.name} →
            </span>
          </div>
        </div>
      </div>

      {showSeller && (
        <SellerModal
          sellerId={item.seller?._id}
          sellerName={item.seller?.name}
          sellerLocation={item.seller?.location}
          onClose={() => setShowSeller(false)}
        />
      )}
    </>
  );
}

export default ItemModal;