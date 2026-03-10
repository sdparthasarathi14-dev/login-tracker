import mongoose from "mongoose";

const loginHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  ip: String,
  browser: String,
  os: String,
  deviceType: String,
  loginTime: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("LoginHistory", loginHistorySchema);