import { useState } from "react";
import bg from "../assets/bg_resetPasswordLink.png";
import "./auth.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();
  const { token } = useParams();

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert("Passwords do not match ❌");
    }

    try {
      const res = await axios.post(
        `https://tradehub-production.up.railway.app/api/auth/reset-password/${token}`,
        { password }
      );

      alert(res.data.message);

      // 🔥 redirect to login after success
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Error resetting password");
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
        <form onSubmit={handleResetPassword} className="auth-form">

          <h2>Reset Your Password</h2>
          <p style={{ fontSize: "14px", marginBottom: "15px", color: "#555" }}>
            Choose a strong, unique password for your account.
          </p>

          <label>New Password</label>
          <div className="input-box">
            <input
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <label>Confirm New Password</label>
          <div className="input-box">
            <input
              type="password"
              placeholder="At least 6 characters"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Reset Password</button>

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

export default ResetPassword;