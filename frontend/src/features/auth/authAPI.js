import axios from "axios";
import { api } from "../../services/api";

//Auth API Calls 

//Register a new user with the provided form data
export const registerUser = (userData) => {
    return api.post("/auth/register", userData);
};

//Login user with email and password credentials
export const loginUser = (credentials) => {
    return api.post("/auth/login", credentials);
};

//Logout the current user by invalidating the session on the server(and clearing cookies client-side via api.js invalidate refreshtoken) )
export const logoutUser = () => {
    return api.post("/auth/logout");
};

//Get the currently authenticated user's profile information
export const getMe = () => {
    return api.get("/auth/me");
};

// Get a pre-signed S3 upload URL from the server for direct client-side uploads
export const getS3UploadUrl = (fileName, fileType) => {

    return api.get(`/auth/s3-upload-url?fileName=${fileName}&fileType=${fileType}`);

};

// Upload the file directly to S3 using the pre-signed URL and fields provided by the server
export const uploadToS3 = async (url, fields, file) => {
    const formData = new FormData();
    console.log("Uploading to S3 with URL:", url);
    console.log("Fields:", fields);
    console.log("File:", file);

    // S3 requires all signed fields to be added to the form before the file
    Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value);
    });

    formData.append("file", file);
    console.log("formData entries", [...formData.entries()]);

    // Note: Do NOT manually set Content-Type: multipart/form-data
    // Axios/Browser will set it automatically with the correct boundary
    const response = axios.post(url, formData);
    console.log("S3 upload response", response);
    console.log("S3 upload response data", response.data);
    return response;
};

// After successful S3 upload, update the user's profile image URL in the database
export const updateProfileImageDB = (imageUrl) => {
    return api.put("/auth/profile-image-direct", { imageUrl });
};

// Update user profile information (name, email, etc.)
export const updateProfile = (userData) => {
    return api.put("/auth/update-profile", userData);
};
