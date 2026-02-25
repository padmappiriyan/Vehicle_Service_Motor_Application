import { diagnoseSymptoms, summarizeReviews } from "../services/hfService.js";

export const getAIDiagnosis = async (req, res) => {
    const { symptoms } = req.body;
    if (!symptoms) return res.status(400).json({ error: "Symptoms are required" });

    try {
        const diagnosis = await diagnoseSymptoms(symptoms);
        res.json({ diagnosis });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAISummary = async (req, res) => {
    const { reviews } = req.body;
    if (!reviews || !Array.isArray(reviews)) return res.status(400).json({ error: "Reviews array is required" });

    try {
        const summary = await summarizeReviews(reviews);
        res.json({ summary });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
