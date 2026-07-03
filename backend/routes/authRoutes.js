import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import transporter from "../config/email.js";
import crypto from "crypto";

const router = express.Router();


// =====================
// SIGNUP (SEND OTP)
// =====================
router.post("/signup", async (req, res) => {
  const { name, email, password, otp } = req.body;

  // check OTP
  if (!global.otpStore || global.otpStore[email] !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // delete OTP after use
  delete global.otpStore[email];

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    isVerified: true,
  });

  await newUser.save();

  res.json({ message: "User registered successfully" });
});
// =====================
// SEND OTP
// =====================
router.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await transporter.sendMail({
    to: email,
    subject: "Your OTP Code",
    html: `<h2>Your OTP is: ${otp}</h2>`,
  });

  // save OTP TEMP (simple way)
  global.otpStore = global.otpStore || {};
  global.otpStore[email] = otp;

  res.json({ message: "OTP sent" });
});

// =====================
// VERIFY OTP
// =====================
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    const tempUser = global.tempUsers?.[email];

    if (!tempUser) {
      return res.status(400).json({ message: "No signup request found" });
    }

    if (tempUser.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (tempUser.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // 🔥 SAVE USER NOW
    const newUser = new User({
      name: tempUser.name,
      email: tempUser.email,
      password: tempUser.password,
      isVerified: true,
    });

    await newUser.save();

    // 🧹 remove temp data
    delete global.tempUsers[email];

    res.json({ message: "Account created successfully ✅" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});


// =====================
// LOGIN
// =====================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 🔥 check verified
    if (!user.isVerified) {
      return res.status(400).json({
        message: "Please verify your email first",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});



// =====================
// Forget pass
// =====================
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  // 🔥 create token
  const token = crypto.randomBytes(32).toString("hex");

  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 min

  await user.save();

  // 🔥 send email
  await transporter.sendMail({
    to: email,
    subject: "Reset Password",
    html: `
      <h3>Click below to reset your password</h3>
      <a href="http://localhost:5173/reset-password/${token}">
        Reset Password
      </a>
    `,
  });

  res.json({ message: "Reset link sent to email ✅" });
});

// =====================
// reset pass
// =====================
router.post("/reset-password/:token", async (req, res) => {
  const { password } = req.body;

  const user = await User.findOne({
    resetToken: req.params.token,
    resetTokenExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  // 🔥 hash new password
  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;

  await user.save();

  res.json({ message: "Password reset successful ✅" });
});

export default router;