import { useState } from "react";
import bg from "../assets/bg_login.png";
import "./auth.css";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 🔥 LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://tradehub-production.up.railway.app/api/auth/login", // 👈 backend URL
        {
          email,
          password,
        }
      );

      console.log(res.data);

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      // ✅ Redirect
      navigate("/home");

    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server not responding");
      }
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
      {/* RIGHT FORM */}
      <div className="auth-right">
        <form onSubmit={handleLogin} className="auth-form">

          <h2>Login</h2>

          <label>Email Address</label>
          <div className="input-box">
            <FaEnvelope className="icon" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="input-box">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div
            className="forgot"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

          <div className="divider">
            <span></span>
            or sign in with
            <span></span>
          </div>

        <div className="socials">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              const decoded = jwtDecode(credentialResponse.credential);
              

              console.log(decoded);

              localStorage.setItem("user", JSON.stringify(decoded));

              alert("Google Login Successful 🚀");

              navigate("/home");
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />

          <button className="social-btn">Facebook</button>
        </div>

          <p className="register">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")}>
              Register Now
            </span>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;