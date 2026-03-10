import express from "express";
import {
  loginUser,
  verifyOTP,
  getLoginHistory
} from "../controllers/auth.controller.js";
import { deviceCheck } from "../middleware/deviceCheck.middleware.js";

const router = express.Router();

router.post("/login", deviceCheck, loginUser);
router.post("/verify-otp", deviceCheck, verifyOTP);
router.get("/history/:email", getLoginHistory);

export default router;