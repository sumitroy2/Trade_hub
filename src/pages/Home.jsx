import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ItemCard from "../components/ItemCard";
import ItemModal from "../components/ItemModal";

const CATEGORIES = ["All", "Electronics", "Fashion", "Books", "Gaming", "Furniture", "Sports", "Others"];
const CONDITIONS = ["All", "Like New", "Good", "Fair", "Poor"];

function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("newest");
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, [search, category, condition, sort]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://tradehub-production.up.railway.app/api/items", {
        params: {
          search,
          category: category === "All" ? "" : category,
          condition: condition === "All" ? "" : condition,
          sort:
            sort === "newest" ? "newest"
            : sort === "price_asc" ? "price_asc"
            : "price_desc",
        },
      });
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <Navbar />
      <div className="browse-container">
        <h1>Browse Listings</h1>
        <p className="subtitle">Find great deals near you</p>

        {/* Search + Sort */}
        <div className="search-row">
          <input
            className="search-input"
            placeholder="🔍 Search listings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="filter-row">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`filter-btn ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Condition Filter */}
        <div className="filter-row">
          {CONDITIONS.map((c) => (
            <button
              key={c}
              className={`filter-btn condition-btn ${condition === c ? "active-condition" : ""}`}
              onClick={() => setCondition(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="results-count">{items.length} listings found</p>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="items-grid">
            {items.map((item) => (
              <ItemCard key={item._id} item={item} onClick={setSelectedItem} />
            ))}
          </div>
        )}
      </div>

      {selectedItem && (
        <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}

export default Home;