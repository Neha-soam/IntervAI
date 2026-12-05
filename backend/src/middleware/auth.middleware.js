const jwt = require("jsonwebtoken");
const blacklistModel = require("../model/blacklst.model");
async function authUser(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }
    const isBlacklisted = await blacklistModel.findOne({ token });
    if (isBlacklisted) {
      return res.status(401).json({ message: "Invalid token" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Error in auth middleware:", error);
    throw error;
    return res.status(500).json({ message: "Internal server error" });
  }
}
module.exports = { authUser };
