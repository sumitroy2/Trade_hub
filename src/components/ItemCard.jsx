function ItemCard({ item, onClick }) {
  const categoryEmoji = {
    Electronics: "📱", Fashion: "👗", Books: "📚",
    Gaming: "🎮", Furniture: "🛋️", Sports: "⚽", Others: "📦",
  };

  const conditionColor = {
    "Like New": "#16a34a", Good: "#2563eb", Fair: "#d97706", Poor: "#dc2626",
  };

  return (
    <div className="item-card" onClick={() => onClick(item)}>
      <div className="item-card-img">
        {item.images && item.images[0] ? (
          <img src={item.images[0]} alt={item.title} />
        ) : (
          <span className="item-emoji">{categoryEmoji[item.category] || "📦"}</span>
        )}
      </div>
      <div className="item-card-body">
        <div className="item-price">₹{item.price.toLocaleString()}</div>
        <div className="item-title">{item.title}</div>
        <div className="item-tags">
          <span className="tag-category">{item.category}</span>
          <span className="tag-condition" style={{ color: conditionColor[item.condition] }}>
            {item.condition}
          </span>
        </div>
        <div className="item-meta">
          <span>📍 {item.seller?.location || item.location}</span>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;