import User from "../models/User.js";
import Vehicle from "../models/Vehicle.js";

/**
 * @desc    Professional Dashboard Metrics
 * Provides a high-level overview of system health and growth.
 */
export const getSystemMetrics = async (req, res) => {
    try {
        const [totalUsers, totalVehicles, customerCount, adminCount, recentActivity] = await Promise.all([
            User.countDocuments(),
            Vehicle.countDocuments(),
            User.countDocuments({ role: "customer" }),
            User.countDocuments({ role: "admin" }),
            User.find().sort({ createdAt: -1 }).limit(10).select("fullName email role createdAt")
        ]);

        res.status(200).json({
            success: true,
            metrics: {
                users: {
                    total: totalUsers,
                    customers: customerCount,
                    admins: adminCount
                },
                infrastructure: {
                    vehicles: totalVehicles
                }
            },
            recentActivity
        });
    } catch (error) {
        console.error("Metrics Error:", error.message);
        res.status(500).json({ success: false, message: "Internal server error while generating metrics." });
    }
};

/**
 * @desc    Get All Users with Advanced Filtering
 */
export const getManageableUsers = async (req, res) => {
    try {
        const { role, search, page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        const filters = {};
        if (role) filters.role = role;
        if (search) {
            filters.$or = [
                { fullName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } }
            ];
        }

        const users = await User.find(filters)
            .populate("vehicles")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select("-refreshToken");

        const total = await User.countDocuments(filters);

        res.status(200).json({
            success: true,
            pagination: {
                total,
                page: Number(page),
                pages: Math.ceil(total / limit)
            },
            users
        });
    } catch (error) {
        console.error("User List Error:", error.message);
        res.status(500).json({ success: false, message: "Error retrieving user data." });
    }
};

/**
 * @desc    Update User Security Profile (Role Management)
 */
export const updateUserSecurity = async (req, res) => {
    try {
        const { role } = req.body;
        if (!["customer", "admin"].includes(role)) {
            return res.status(400).json({ success: false, message: "Unsupported role type." });
        }

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        user.role = role;
        await user.save();

        res.status(200).json({
            success: true,
            message: `User role upgraded to ${role}`,
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Security Update Error:", error.message);
        res.status(500).json({ success: false, message: "Failed to update user security permissions." });
    }
};

/**
 * @desc    System Maintenance: Delete User Account
 */
export const maintenanceDeleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: "User not found." });

        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({ success: false, message: "Self-deletion is restricted for safety." });
        }

        // Clean up vehicles first
        await Vehicle.deleteMany({ owner: user._id });
        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({ success: true, message: "User and all associated data purged successfully." });
    } catch (error) {
        console.error("Account Purge Error:", error.message);
        res.status(500).json({ success: false, message: "Cleanup operation failed." });
    }
};
