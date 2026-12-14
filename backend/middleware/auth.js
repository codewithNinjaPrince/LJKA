import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const MEMBER_IDLE_TIMEOUT_MS = 24 * 60 * 60 * 1000;

const authUser = async (req, res, next) => {
  try {

    let token = req.headers.token || req.headers.authorization;

    if (!token) {
      console.log("Not Authorized");
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("accountStatus lastPortalActivityAt");
    if (!user || user.accountStatus === "disabled") {
      return res.status(401).json({ success: false, message: "Account access is no longer active" });
    }

    if (!user.lastPortalActivityAt || Date.now() - user.lastPortalActivityAt.getTime() >= MEMBER_IDLE_TIMEOUT_MS) {
      return res.status(401).json({ success: false, message: "Your session expired after 24 hours of inactivity. Please log in again." });
    }

    // Keep the session alive only when the member actually uses a protected
    // API. Do not block the request path while this timestamp is persisted.
    User.updateOne({ _id: user._id }, { $set: { lastPortalActivityAt: new Date() } }).exec().catch(() => {});

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};


export default authUser;
