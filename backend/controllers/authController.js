import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";
import User from "../models/User.js";
import validatePassword from "../utils/validatePassword.js";
import { deleteFromS3, S3_BUCKET, getPresignedPostData } from "../config/s3.js";
import Vehicle from "../models/Vehicle.js";


//Cookie options for Refresh Token
const refreshTokenOptions = (isDelete = false) => {
  const isProd = process.env.NODE_ENV === "production";
  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };
  if (!isDelete) {
    options.maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  }
  return options;
};

// Helper: generate Access Token (short lived)
const generateAccessToken = (user) =>
  jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

// Helper: generate Refresh Token (long lived)
const generateRefreshToken = (user) =>
  jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET || "refresh_secret_key",
    { expiresIn: "7d" }
  );

//Helper: safe user payload (no password) 
const safeUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  vehicles: user.vehicles,
  role: user.role,
  profileImage: user.profileImage,
  createdAt: user.createdAt,
});

//REGISTER  
export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    console.log("Register request body:", req.body); // Debug log

    // Required fields
    if (!fullName || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide all required fields." });
    }

    // Email format
    if (!validator.isEmail(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Please enter a valid email." });
    }

    // Password strength
    const passwordError = validatePassword(password);
    if (passwordError) {
      return res.status(400).json({ success: false, message: passwordError });
    }

    // Duplicate check
    const exists = await User.findOne({ email });
    if (exists) {
      return res
        .status(409)
        .json({ success: false, message: "User already exists with this email." });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "customer",
    });

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save Refresh Token in DB
    user.refreshToken = refreshToken;
    await user.save();

    // Population not strictly needed here as it's a new user, but for consistency:
    const populatedUser = await User.findById(user._id).populate("vehicles");

    // Set Refresh Token in cookie
    res.cookie("refreshToken", refreshToken, refreshTokenOptions());

    return res.status(201).json({
      success: true,
      message: "Account created successfully!",
      user: safeUser(populatedUser),
      accessToken,
    });

  } catch (error) {
    console.error("Register error:", error.message);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};


//LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide email and password." });
    }

    // Explicitly select password (schema has select: false)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials." });
    }

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save Refresh Token in DB
    user.refreshToken = refreshToken;
    await user.save();

    // Populate vehicles
    const populatedUser = await User.findById(user._id).populate("vehicles");

    // Set Refresh Token in cookie
    res.cookie("refreshToken", refreshToken, refreshTokenOptions());

    return res.status(200).json({
      success: true,
      message: "Logged in successfully!",
      user: safeUser(populatedUser),
      accessToken,
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};


//REFRESH TOKEN
export const refreshToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({ success: false, message: "Refresh token missing" });
    }

    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET || "refresh_secret_key");
    const user = await User.findById(decoded.id).select("+refreshToken");

    if (!user || user.refreshToken !== token) {
      return res.status(401).json({ success: false, message: "Invalid or expired refresh token" });
    }

    const newAccessToken = generateAccessToken(user);

    return res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error("RefreshToken error:", error.message);
    return res.status(401).json({ success: false, message: "Invalid refresh token" });
  }
};


//LOGOUT
export const logout = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (token) {
      // Invalidate token in DB
      const decoded = jwt.decode(token);
      if (decoded && decoded.id) {
        await User.findByIdAndUpdate(decoded.id, { refreshToken: null });
      }
    }
  } catch (error) {
    console.error("Logout DB cleanup error:", error.message);
  }

  // Always clear cookie and return success
  res.clearCookie("refreshToken", refreshTokenOptions(true));
  return res.status(200).json({ success: true, message: "Logged out successfully." });
};


//GET CURRENT USER
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("vehicles");
    return res.status(200).json({ success: true, user: safeUser(user) });
  } catch (error) {
    console.error("getMe error:", error.message);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
//GET PRESIGNED S3 POST DATA
export const getS3UploadUrl = async (req, res) => {
  try {
    const { fileName, fileType } = req.query;
    console.log("S3 upload request:", { fileName, fileType }); // Debug log

    if (!fileName || !fileType) {
      return res.status(400).json({ success: false, message: "File name and type are required." });
    }

    // Only allow images
    if (!fileType.startsWith("image/")) {
      return res.status(400).json({ success: false, message: "Only image files are allowed." });
    }

    const extension = fileName.split('.').pop();
    const key = `profile-images/${req.user._id}-${Date.now()}.${extension}`;

    const { url, fields } = await getPresignedPostData(key, fileType);
    console.log("pre-signed url", url);
    console.log("pre-signed fields", fields);
    const publicUrl = `https://${S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
    console.log("public url", publicUrl);
    return res.status(200).json({
      success: true,
      url,
      fields,
      publicUrl,
      key
    });
  } catch (error) {
    console.error("Presigned POST error:", error.message);
    return res.status(500).json({ success: false, message: "Failed to generate upload parameters." });
  }
};

//UPDATE PROFILE IMAGE IN DB AFTER S3 UPLOAD
export const updateProfileImageAfterUpload = async (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ success: false, message: "imageUrl is required." });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    // Cleanup old image if it exists and is different
    if (user.profileImage && user.profileImage !== imageUrl) {
      await deleteFromS3(user.profileImage);
    }

    user.profileImage = imageUrl;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile image updated successfully!",
      user: safeUser(user)
    });
  } catch (error) {
    console.error("Update profile DB error:", error.message);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
//UPDATE PROFILE DETAILS
export const updateProfile = async (req, res) => {
  try {
    const { fullName, phone, vehicleDetails } = req.body;

    const user = await User.findById(req.user._id).populate("vehicles");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    if (fullName) user.fullName = fullName;
    if (phone) user.phone = phone;

    // Handle Vehicle Details (Creation or update of first vehicle for now)
    if (vehicleDetails) {
      let vehicle;
      if (user.vehicles && user.vehicles.length > 0) {
        // Update existing first vehicle
        vehicle = await Vehicle.findByIdAndUpdate(
          user.vehicles[0]._id,
          { ...vehicleDetails },
          { new: true }
        );
      } else {
        // Create new vehicle
        vehicle = await Vehicle.create({
          ...vehicleDetails,
          owner: user._id
        });
        user.vehicles.push(vehicle._id);
      }
    }

    await user.save();

    // Refresh user with populated vehicles
    const updatedUser = await User.findById(user._id).populate("vehicles");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      user: safeUser(updatedUser)
    });
  } catch (error) {
    console.error("Update profile error:", error.message);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
