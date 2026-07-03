import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [tab, setTab] = useState("overview");
  const [myItems, setMyItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const decoded = token ? JSON.parse(atob(token.split(".")[1])) : {};

  useEffect(() => {
    fetchMyItems();
    fetchReviews();
  }, []);

  const fetchMyItems = async () => {
    try {
      const res = await axios.get("https://tradehub-production.up.railway.app/api/items", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Filter items by current user
      const mine = res.data.filter((i) => i.seller?._id === decoded.id || i.seller === decoded.id);
      setMyItems(mine);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`https://tradehub-production.up.railway.app/api/reviews/${decoded.id}`);
      setReviews(res.data.reviews || []);
      setUser({ avgRating: res.data.averageRating, totalReviews: res.data.totalReviews });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await axios.delete(`https://tradehub-production.up.railway.app/api/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyItems((prev) => prev.filter((i) => i._id !== id));
    } catch (err) {
      alert("Could not delete item");
    }
  };

  const totalViews = myItems.reduce((s, i) => s + (i.views || 0), 0);
  const avgRating = user?.avgRating || 0;

  return (
    <div className="page">
      <Navbar />
      <div className="dashboard-layout">
        {/* Sidebar */}
        <div className="dash-sidebar">
          <div className="dash-profile">
            <div className="dash-avatar">{decoded.name?.[0]?.toUpperCase()}</div>
            <div className="dash-username">{decoded.name}</div>
            <div className="dash-location">{decoded.location || "India"}</div>
            <div className="dash-stars">
              {"★".repeat(Math.round(avgRating))}{"☆".repeat(5 - Math.round(avgRating))}
              {avgRating}
            </div>
          </div>
          {[
            { key: "overview", label: "📊 Overview" },
            { key: "listings", label: "📦 My Listings" },
            { key: "reviews", label: "⭐ Reviews" },
            { key: "profile", label: "👤 Profile" },
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`dash-nav-btn ${tab === key ? "active" : ""}`}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Main content */}
        <div className="dash-main">
          {tab === "overview" && (
            <>
              <h2>Overview</h2>
              <div className="stats-grid">
                <div className="stat-card blue"><div className="stat-num">{myItems.length}</div><div>Active Listings</div></div>
                <div className="stat-card green"><div className="stat-num">{user?.totalReviews || 0}</div><div>Reviews</div></div>
                <div className="stat-card yellow"><div className="stat-num">{avgRating}</div><div>Avg Rating</div></div>
                <div className="stat-card red"><div className="stat-num">0</div><div>Pending Offers</div></div>
                <div className="stat-card purple"><div className="stat-num">{totalViews}</div><div>Total Views</div></div>
              </div>
              <h2>Recent Listings</h2>
              <div className="listing-list">
                {myItems.slice(0, 3).map((item) => (
                  <div key={item._id} className="listing-row">
                    <div>
                      <div className="listing-title">{item.title}</div>
                      <div className="listing-sub">{item.category} · {item.condition}</div>
                    </div>
                    <div className="listing-price">₹{item.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "listings" && (
            <>
              <h2>My Listings</h2>
              <button className="add-btn" onClick={() => navigate("/post")}>+ Add New</button>
              <div className="listing-list">
                {myItems.map((item) => (
                  <div key={item._id} className="listing-row">
                    <div>
                      <div className="listing-title">{item.title}</div>
                      <div className="listing-sub">{item.category} · {item.condition}</div>
                    </div>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                      <div className="listing-price">₹{item.price.toLocaleString()}</div>
                      <button className="delete-btn" onClick={() => handleDelete(item._id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "reviews" && (
            <>
              <h2>Reviews ({user?.totalReviews || 0})</h2>
              {reviews.map((r, i) => (
                <div key={i} className="review-card">
                  <div className="review-header">
                    <span className="review-author">{r.reviewer?.name}</span>
                    <span className="review-stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                  </div>
                  {r.item && <div className="review-item">Item: {r.item.title}</div>}
                  <div className="review-comment">{r.comment}</div>
                  <div className="review-date">{new Date(r.createdAt).toLocaleDateString()}</div>
                </div>
              ))}
            </>
          )}

          {tab === "profile" && (
            <>
              <h2>Profile</h2>
              <div className="profile-card">
                <div className="dash-avatar large">{decoded.name?.[0]?.toUpperCase()}</div>
                <div className="profile-info">
                  <div><strong>Name:</strong> {decoded.name}</div>
                  <div><strong>Email:</strong> {decoded.email}</div>
                  <div><strong>Location:</strong> {decoded.location || "Not set"}</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;