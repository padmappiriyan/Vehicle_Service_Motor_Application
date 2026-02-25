import { Router } from "express";
import { getAIDiagnosis, getAISummary } from "../controllers/aiController.js";

const router = Router();

router.post("/diagnose", getAIDiagnosis);
router.post("/summarize-reviews", getAISummary);

export default router;
