import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ── Protect routes — verifies the JWT from the httpOnly cookie 
export const protect = async (req, res, next) => {
    try {
        let token;

        // 1. Read the token from the Authorization header
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated. Please log in.",
            });
        }

        // 2. Verify the token
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET);
        } catch (err) {
            const msg =
                err.name === "TokenExpiredError"
                    ? "Session expired. Please log in again."
                    : "Invalid token. Please log in again.";
            return res.status(401).json({ success: false, message: msg, code: "TOKEN_EXPIRED" });
        }

        // 3. Make sure the user still exists in DB
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists.",
            });
        }

        // 4. Attach the user to the request
        req.user = user;
        next();
    } catch (error) {
        console.error("Auth middleware error:", error.message);
        return res.status(500).json({ success: false, message: "Server error." });
    }
};

// ── Restrict to specific roles ────────────────────────────────────────────
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to perform this action.",
            });
        }
        next();
    };
};
