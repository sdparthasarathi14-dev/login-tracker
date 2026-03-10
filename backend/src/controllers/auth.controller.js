import User from "../models/user.model.js";
import LoginHistory from "../models/loginHistory.model.js";
import { generateOTP } from "../utils/otp.util.js";
import { sendOTPEmail } from "../utils/mail.util.js";

export const loginUser = async (req, res) => {
  try {
    const { email } = req.body;
    const { browser, os, deviceType } = req.deviceInfo;

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket?.remoteAddress ||
      req.ip;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email });
    }

    const browserName = browser?.toLowerCase() || "";
    const isEdge =
      browserName.includes("edge") ||
      browserName.includes("edg"); 

    const isChrome =
      browserName.includes("chrome") && !isEdge;

    if (isChrome) {
      const otp = generateOTP();
      user.otp = otp;
      user.otpExpiry = Date.now() + 5 * 60 * 1000;
      await user.save();

      await sendOTPEmail(email, otp);

      return res.json({
        message: "OTP sent to email",
        requireOTP: true
      });
    }

    if (isEdge) {
      await LoginHistory.create({
        userId: user._id,
        ip,
        browser,
        os,
        deviceType
      });

      return res.json({
        message: "Login successful",
        requireOTP: false
      });
    }

    await LoginHistory.create({
      userId: user._id,
      ip,
      browser,
      os,
      deviceType
    });

    return res.json({
      message: "Login successful",
      requireOTP: false
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const { browser, os, deviceType } = req.deviceInfo;

    const ip =
      req.headers["x-forwarded-for"]?.split(",")[0] ||
      req.socket?.remoteAddress ||
      req.ip;

    const user = await User.findOne({ email });

    if (!user || user.otp !== otp || user.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    await LoginHistory.create({
      userId: user._id,
      ip,
      browser,
      os,
      deviceType
    });

    return res.json({ message: "Login successful with OTP" });
  } catch (error) {
    console.error("OTP verify error:", error);
    res.status(500).json({ message: "Server error during OTP verification" });
  }
};

export const getLoginHistory = async (req, res) => {
  try {
    const { email } = req.params;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const history = await LoginHistory.find({ userId: user._id })
      .sort({ loginTime: -1 });

    return res.json(history);
  } catch (error) {
    console.error("History error:", error);
    res.status(500).json({ message: "Server error fetching history" });
  }
};