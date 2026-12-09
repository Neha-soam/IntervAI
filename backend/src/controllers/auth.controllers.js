const userModel = require("../model/user.model");
const blacklistModel = require("../model/blacklst.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/**
 *
 * @name registerUserController
 * @description register a new user expecting username, email and password in the request body
 * @acess Public
 */
async function registerUserController(req, res) {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Username, email, and password are required" });
    }
    const isUserAlreadyExists = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (isUserAlreadyExists) {
      return res
        .status(400)
        .json({ message: "A user with this username or email already exists" });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({ username, email, password: hash });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        username: user.username,
        email: user.email,
        id: user._id,
      },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
}
/**
 *
 * @name loginUserController
 * @description login a user expecting email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 60 * 60 * 1000,
      path: "/",
    }); // 1 hour
    return res.status(200).json({
      message: "User logged in successfully",
      user: { username: user.username, email: user.email, id: user._id },
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    throw error;
  }
}

/**
 * @route logoutUserController
 * @desc clear token from cookies and add it to blacklist
 * @access Public
 */
async function logoutUserController(req, res) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "No token found" });
    }
    // Add the token to the blacklist
    await blacklistModel.create({ token });
    // Clear the token from cookies
    const isProduction = process.env.NODE_ENV === "production";

    res.clearCookie("token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      path: "/",
    });
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("Error logging out user:", error);
    throw error;
  }
}
/**
 * @name getMeController
 * @description get the current logged in user deatils
 * @access  private
 */
async function getMeController(req, res, next) {
  const user = await userModel.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json({
    message: "User details fetched successfully",
    user: { username: user.username, email: user.email, id: user._id },
  });
}

module.exports = {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeController,
};
