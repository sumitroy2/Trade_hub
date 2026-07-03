import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function AddItem() {
  const [form, setForm] = useState({
    title: "", price: "", location: "",
    category: "Electronics", condition: "Good", description: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post("https://tradehub-production.up.railway.app/api/items", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Item posted successfully! 🎉");
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post item");
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <Navbar />
      <div className="post-container">
        <h1>Post an Item</h1>
        <p className="subtitle">List your item for thousands of buyers to see</p>

        <form onSubmit={handleSubmit} className="post-form">
          <div className="form-group">
            <label>Item Title *</label>
            <input
              name="title" placeholder="e.g. iPhone 13 Pro 256GB"
              value={form.title} onChange={handleChange} required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (₹) *</label>
              <input
                name="price" type="number" placeholder="5000"
                value={form.price} onChange={handleChange} required
              />
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input
                name="location" placeholder="Mumbai"
                value={form.location} onChange={handleChange} required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {["Electronics","Fashion","Books","Gaming","Furniture","Sports","Others"].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Condition</label>
              <select name="condition" value={form.condition} onChange={handleChange}>
                {["Like New","Good","Fair","Poor"].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              placeholder="Describe your item — condition details, what's included, reason for selling..."
              value={form.description} onChange={handleChange} required rows={5}
            />
          </div>

          <div className="upload-box">
            <span>📷</span>
            <p><strong>Upload Photos</strong></p>
            <p>Drag & drop or click to browse</p>
          </div>

          <button type="submit" className="post-submit-btn" disabled={loading}>
            {loading ? "Posting..." : "🚀 Post Item"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddItem;