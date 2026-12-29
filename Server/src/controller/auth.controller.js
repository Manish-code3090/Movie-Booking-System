import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/usermodel.js";
import RefreshToken from "../models/refreshToken.js";
import {
  creatJti,
  encryptToken,
  rotateRefreshToken,
  signAccessToken,
  signRefreshToken,
  createRefreshToken,
  setRefreshCookie,
} from "../util/auth.js";
import asyncHandler from "../util/asyncHandler.util.js";
import apiError from "../util/error.util.js";

// register function for new user
export const register = asyncHandler(async (req, res) => {
  const { username, email, password, role } = req.body;
  if (username && email && password) {
   // console.log("Received registration data:", { username, email, password }); // Log the received data for debugging
    const existingUser = await User.findOne({ email });
   // console.log("Existing user check:", existingUser); // Log the existing user for debugging
    if (existingUser) {
      throw new apiError("User already exists", 400);
    }
    const hash = await bcrypt.hash(password, 10);
    let user_role = role  ? role : "CUSTOMER"; 
    user_role = user_role.toUpperCase();
    if ([ "ADMIN", "SUPER_ADMIN"].includes(user_role)) {
      throw new apiError("Invalid role specified", 400);
    }
    const newUser = new User({
      username,
      email,
      hash_password: hash,
      role: user_role,
    });
    const user = await newUser.save();
 //   console.log("User saved to database:", user); // Log the saved user for debugging
    if (!user) {
      throw new apiError("Unable to save user", 500);
    }
    console.log("User successfully created", user);
    return res.status(201).json({
      message: "User created",
    });
  }
 // console.log("Missing required fields in registration request:", req.body); // Log missing fields for debugging
  return res.status(400).json({ message: "Missing required fields" });
});

export const registerAdmin = asyncHandler(async (req, res)=>{
  const {superAdminEmail, superAdminPassword,  username, email, password, role } = req.body;
  
if (superAdminEmail !== process.env.SUPER_ADMIN_EMAIL || superAdminPassword !== process.env.SUPER_ADMIN_PASSWORD) {
    throw new apiError("Unauthorized: Invalid super admin credentials", 401);
  }

  if (username && email && password) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new apiError("User already exists", 400);
    }
    const hash = await bcrypt.hash(password, 10);
    let user_role = role  ? role : "ADMIN"; 
    user_role = user_role.toUpperCase();
    if (![ "ADMIN", "SUPER_ADMIN"].includes(user_role)) {
      throw new apiError("Invalid role specified", 400);
    }

    const newUser = new User({
      username,
      email,
      hash_password: hash,
      role: user_role,
    });
    const user = await newUser.save();
    if (!user) {
      throw new apiError("Unable to save user", 500);
    }
    console.log("Admin user successfully created", user);
    return res.status(201).json({
      message: "Admin user created",
    });
  }
  return res.status(400).json({ message: "Missing required fields" });
})

// login function
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log("Login request received:", { email, password }); // Log the received data for debugging
  // finding user with email and username
  const user = await User.findOne({email});
  console.log("User found in database:", user); // Log the found user for debugging
  if (!user) {
    throw new apiError("Wrong credentials", 404);
  }
  const match = await bcrypt.compare(password, user.hash_password);
console.log("Password match result:", match); // Log the password match result for debugging
  // if crediential is correct then create access token and refresh token
  if (user && match) {
    const ascessToken = signAccessToken(user);
    const jti = creatJti();
    const refreshToken = signRefreshToken(user, jti);
    await createRefreshToken(
      user._id,
      user.role,
      jti,
      req.ip,
      refreshToken,
      req.headers["user-agent"] || " ",
    );
    setRefreshCookie(res, refreshToken);
    // console.log("Login successfull",ascessToken); // testing purpose
    const responseUser = {
      username: user.username,
      email: user.email,
      role: user.role,
    }
    return res.status(200).json({ message: "Login successfull", user: responseUser, ascessToken });
  }
  // if credintial is wrong then send error message
  throw new apiError("Wrong credentials", 404);
});

export const refreshAscessToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) throw new apiError("Unauthorized", 404);
  const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
 // console.log("Decoded refresh token:", decoded); // Log the decoded token for debugging
  const tokenHash = encryptToken(refreshToken);
  const existingToken = await RefreshToken
    .findOne({ tokenHash, jti: decoded.jti })
    .populate("user");
  if (
    !existingToken ||
    existingToken.revokedAt ||
    existingToken.expiresAt < new Date()
  ) {
    throw new apiError("Token invalid or expired", 401);
  }
  const newAscessToken = await rotateRefreshToken(
    existingToken,
    existingToken.user,
    req,
    res,
  );
  const responseUser = {
    username: existingToken.user.username,
  email: existingToken.user.email,
    role: existingToken.user.role,
  }
  return res.status(200).json({ ascessToken: newAscessToken, user: responseUser });
});

export const Logout = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (token) {
    const tokenHash = encryptToken(token);
    const doc = await RefreshToken.findOne({ tokenHash }); 
    if (doc && !doc.revokedAt) {
      doc.revokedAt = new Date();
      await doc.save();
    }
  }
  res.clearCookie("token", { path: "/api/auth/refresh" });
  res.json({ message: "Logged out" });
});
