import { UAParser } from "ua-parser-js";

export const deviceCheck = (req, res, next) => {
  const parser = new UAParser(req.headers["user-agent"]);
  const device = parser.getDevice();
  const browser = parser.getBrowser();
  const os = parser.getOS();

  req.deviceInfo = {
    browser: browser.name || "Unknown",
    os: os.name || "Unknown",
    deviceType: device.type || "desktop"
  };


  if (req.deviceInfo.deviceType === "mobile") {
    const hour = new Date().getHours();
    if (hour < 10 || hour >= 13) {
      return res.status(403).json({
        message: "Mobile access allowed only between 10 AM and 1 PM"
      });
    }
  }

  next();
};