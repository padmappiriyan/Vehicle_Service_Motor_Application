import { api } from "./api";

export const getAIDiagnosis = async (symptoms) => {
    const res = await api.post("/ai/diagnose", { symptoms });
    return res.data;
};

export const getAISummary = async (reviews) => {
    const res = await api.post("/ai/summarize-reviews", { reviews });
    return res.data;
};
