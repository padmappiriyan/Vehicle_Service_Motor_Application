import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "dotenv";
import connectDB from "./config/db.js";

// Load env before anything else to ensure all env vars are available in controllers, routes, etc.
config();

// Routes 
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import placeRoutes from "./routes/place.js";
import aiRoutes from "./routes/ai.js";

// Connect to MongoDB 
connectDB();

const app = express();

//Middleware 
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true, // allow cookies to be sent cross-origin 
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//Routes 
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/places", placeRoutes);
app.use("/api/ai", aiRoutes);

//Global error handler (catches multer & other thrown errors)
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err.message);

  // Multer file-size / file-type errors
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ success: false, message: "File too large. Max 5 MB." });
  }
  if (err.message?.includes("Only JPEG")) {
    return res.status(400).json({ success: false, message: err.message });
  }

  return res
    .status(err.status || 500)
    .json({ success: false, message: err.message || "Internal server error." });
});

// Start server on specified PORT or default to 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});