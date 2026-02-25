import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance with credentials support
export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true,// allow cookies to be sent cross-origin for refresh token handling
});

// Helper to get access token from localStorage
export const getAccessToken = () => localStorage.getItem("accessToken");
export const setAccessToken = (token) => localStorage.setItem("accessToken", token);
export const removeAccessToken = () => localStorage.removeItem("accessToken");

// Request interceptor for API calls
api.interceptors.request.use(
    (config) => {
        const token = getAccessToken();
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for API calls
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && error.response?.data?.code === "TOKEN_EXPIRED" && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const response = await api.post("/auth/refresh");
                const { accessToken } = response.data;
                setAccessToken(accessToken);
                api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (err) {
                // Refresh token also failed, logout user
                removeAccessToken();
                localStorage.removeItem("user");
                window.location.href = "/login"; // Redirect to login
                return Promise.reject(err);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
