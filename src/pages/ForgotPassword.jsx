import { useState } from "react";
import bg from "../assets/bg_resetPassword.png";
import "./auth.css";
import { FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ✅ ADD THIS

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://tradehub-production.up.railway.app/api/auth/forgot-password",
        { email }
      );

      alert(res.data.message); // ✅ correct

    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="auth-container"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="auth-right">
        <form onSubmit={handleReset} className="auth-form">

          <h2>Forgot Password</h2>

          <label>Email Address</label>
          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit">Send Reset Link</button>

          <p className="register">
            <span onClick={() => navigate("/login")}>
              Back to Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;