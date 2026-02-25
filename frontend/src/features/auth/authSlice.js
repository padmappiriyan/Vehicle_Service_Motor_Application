import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as authAPI from "./authAPI";
import { setAccessToken, removeAccessToken } from "../../services/api";

//Async Thunks 

export const signupAsync = createAsyncThunk(
    "auth/signup",
    async (formData, { rejectWithValue }) => {
        try {
            const response = await authAPI.registerUser(formData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Signup failed. Please try again."
            );
        }
    }
);

export const loginAsync = createAsyncThunk(
    "auth/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await authAPI.loginUser(credentials);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed. Please try again."
            );
        }
    }
);

export const logoutAsync = createAsyncThunk(
    "auth/logout",
    async (_, { rejectWithValue }) => {
        try {
            console.log("Attempting to logout...");
            const response = await authAPI.logoutUser();
            console.log("Logout response:", response.data);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Logout failed."
            );
        }
    }
);

export const checkAuthAsync = createAsyncThunk(
    "auth/checkAuth",
    async (_, { rejectWithValue }) => {
        try {
            const response = await authAPI.getMe();
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Not authenticated."
            );
        }
    }
);

export const updateProfileImageAsync = createAsyncThunk(
    "auth/updateProfileImage",
    async (file, { rejectWithValue }) => {
        try {
            // 1. Get pre-signed POST data from backend
            const { data: signData } = await authAPI.getS3UploadUrl(file.name, file.type);
            console.log("Received pre-signed data:", signData);

            const { url, fields, publicUrl } = signData;
            console.log("Pre-signed URL:", url);
            console.log("Pre-signed fields:", fields);
            console.log("Public URL:", publicUrl);

            // 2. Upload directly to S3 using POST
            await authAPI.uploadToS3(url, fields, file);

            // 3. Confirm with backend to update DB
            const { data: updateData } = await authAPI.updateProfileImageDB(publicUrl);
            console.log("Profile image updated in DB:", updateData);

            return updateData;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update profile image."
            );
        }
    }
);

export const updateProfileAsync = createAsyncThunk(
    "auth/updateProfile",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await authAPI.updateProfile(userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update profile."
            );
        }
    }
);

//Initial State 

const initialState = {
    user: JSON.parse(localStorage.getItem("user")) || null,
    isAuthenticated: !!localStorage.getItem("user") && !!localStorage.getItem("accessToken"),
    loading: false,
    error: null,
    successMessage: null,
};

//Slice 

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
        clearSuccess(state) {
            state.successMessage = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // signup
            .addCase(signupAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signupAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.successMessage = action.payload.message;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
                setAccessToken(action.payload.accessToken);
            })
            .addCase(signupAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // login
            .addCase(loginAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.successMessage = action.payload.message;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
                setAccessToken(action.payload.accessToken);
            })
            .addCase(loginAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // logout
            .addCase(logoutAsync.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.loading = false;
                localStorage.removeItem("user");
                removeAccessToken();
            })
            .addCase(logoutAsync.rejected, (state) => {
                // Even if backend logout fails, we clear local state for security
                state.user = null;
                state.isAuthenticated = false;
                state.loading = false;
                localStorage.removeItem("user");
                removeAccessToken();
            })
            // checkAuth
            .addCase(checkAuthAsync.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isAuthenticated = true;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
            })
            .addCase(checkAuthAsync.rejected, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                localStorage.removeItem("user");
                removeAccessToken();
            })
            // updateProfileImage
            .addCase(updateProfileImageAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfileImageAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
                state.successMessage = action.payload.message;
            })
            .addCase(updateProfileImageAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // updateProfile
            .addCase(updateProfileAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfileAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
                state.successMessage = action.payload.message;
            })
            .addCase(updateProfileAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export const { clearError, clearSuccess } = authSlice.actions;
export default authSlice.reducer;
