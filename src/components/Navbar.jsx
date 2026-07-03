import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/home")}>
        <span className="logo-trade">Trade</span>
        <span className="logo-hub">Hub</span>
      </div>

      <div className="navbar-links">
        <button
          className={`nav-btn ${isActive("/home") ? "active" : ""}`}
          onClick={() => navigate("/home")}
        >
          Browse
        </button>

        <button
          className={`nav-btn post-btn ${isActive("/post") ? "active" : ""}`}
          onClick={() => navigate("/post")}
        >
          + Post Item
        </button>

        <button
          className={`nav-btn chat-btn ${isActive("/chat") ? "active" : ""}`}
          onClick={() => navigate("/chat")}
        >
          💬 Chat
          <span className="chat-dot" />
        </button>

        <button
          className={`nav-btn ${isActive("/dashboard") ? "active" : ""}`}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

        <button className="nav-btn" onClick={handleLogout}>
          Logout
        </button>

        <button className="theme-toggle" onClick={() => setDark(!dark)}>
          {dark ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;