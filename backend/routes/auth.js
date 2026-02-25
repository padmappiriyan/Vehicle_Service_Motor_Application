import { Router } from "express";
import {
    register,
    login,
    logout,
    refreshToken,
    getMe,
    getS3UploadUrl,
    updateProfileImageAfterUpload,
    updateProfile
} from "../controllers/authController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);

// Universal Protected routes (Both Admin & Customer)
router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

// Customer-Specific routes (Admins restricted)
router.get("/s3-upload-url", protect, authorize("customer"), getS3UploadUrl);
router.put("/profile-image-direct", protect, authorize("customer"), updateProfileImageAfterUpload);
router.put("/update-profile", protect, authorize("customer"), updateProfile);

export default router;
