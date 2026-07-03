import { useState } from "react";
import bg from "../assets/bg_signup.png";
import "./auth.css";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();

  // 🔥 SEND OTP
  const handleSendOtp = async () => {
    try {
      const res = await axios.post(
        "https://tradehub-production.up.railway.app/api/auth/send-otp",
        { email }
      );

      alert("OTP sent to your email");
      setOtpSent(true);

    } catch (error) {
      alert(error.response?.data?.message || "Enter Email Address");
    }
  };

  // 🔥 REGISTER
  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://tradehub-production.up.railway.app/api/auth/signup",
        {
          name,
          email,
          password,
          otp,
        }
      );

      alert("Registration successful ✅");
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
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
        <form onSubmit={handleSignup} className="auth-form">

          <h2>Register</h2>

          {/* NAME */}
          <label>Full Name</label>
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* EMAIL + VERIFY BUTTON */}
          <label>Email Address</label>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>            <div className="input-box" style={{ flex: 1 }}>
              <FaEnvelope className="icon" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={handleSendOtp}
              style={{
                padding: "6px 10px",   // 🔥 smaller
                borderRadius: "6px",
                background: "#166534",
                width: "75px",
                color: "white",
                cursor: "pointer",
                height: "40px",        // 🔥 match input height
              }}
            >
              Verify
            </button>
          </div>

          {/* PASSWORD */}
          <label>Password</label>
          <div className="input-box">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* OTP FIELD */}
          {otpSent && (
            <>
              <label>Enter OTP</label>
              <div className="input-box">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
            </>
          )}

          <button type="submit">Register</button>

          <p className="register">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Signup;