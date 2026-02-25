import axios from 'axios';
import { config } from 'dotenv';

config();

const HF_API_URL = "https://router.huggingface.co/v1/chat/completions";
const API_KEY = process.env.HUGGING_FACE_API_KEY;

/**
 * Call Hugging Face Router API (Chat Completions)
 * @param {string} model - Model name
 * @param {string} prompt - User prompt
 */
async function query(model, prompt) {
    if (!API_KEY) {
        throw new Error("HUGGING_FACE_API_KEY is missing in .env file. Please add it to use AI features.");
    }
    try {
        const response = await axios.post(HF_API_URL, {
            model: model,
            messages: [
                { role: "user", content: prompt }
            ],
            max_tokens: 500
        }, {
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
            },
        });
        console.log("Hugging Face API Response:", response.data.choices[0]);
        return response.data.choices[0]?.message?.content || "No response received.";
    } catch (error) {
        console.error("Hugging Face API Error:", error.response?.data || error.message);
        throw new Error("AI service is currently unavailable.");
    }
}

/**
 * Diagnose vehicle symptoms
 * @param {string} symptomText 
 */
export const diagnoseSymptoms = async (symptomText) => {
    const model = "Qwen/Qwen2.5-7B-Instruct";
    const prompt = `You are an expert car mechanic. A user describes their car symptoms as: "${symptomText}". 
    Provide a concise diagnosis including:
    1. Possible cause.
    2. Estimated urgency (Low, Medium, High).
    3. Suggested next step.
    Keep it professional and helpful.`;

    return await query(model, prompt);
};

/**
 * Summarize garage reviews
 * @param {Array} reviews 
 */
export const summarizeReviews = async (reviews) => {
    if (!reviews || reviews.length === 0) return "No reviews available to summarize.";

    const model = "Qwen/Qwen2.5-7B-Instruct";
    const reviewsText = reviews.join("\n- ");
    const prompt = `Summarize the following garage reviews into a list of "Pros" and "Cons". 
    Be concise and objective.
    Reviews:
    - ${reviewsText}`;

    return await query(model, prompt);
};
