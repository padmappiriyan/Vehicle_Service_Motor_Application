import { Router } from "express";
import {
    getSystemMetrics,
    getManageableUsers,
    updateUserSecurity,
    maintenanceDeleteUser
} from "../controllers/adminController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = Router();

/**
 * STRICT SECURITY:
 * These endpoints are exclusively for Administration.
 * Access is restricted to accounts with the 'admin' role.
 */
router.use(protect);
router.use(authorize("admin"));

router.get("/metrics", getSystemMetrics);
router.get("/users", getManageableUsers);
router.put("/users/:id/security", updateUserSecurity);
router.delete("/users/:id", maintenanceDeleteUser);

export default router;
