# Vehicle Service App - Frontend Implementation

A modern, responsive React-based dashboard for vehicle management and AI-assisted diagnostics.

## ✨ Features

- **Dynamic Navigation**: Clean, floating navbar with glassmorphism effects.
- **Interactive Dashboard**: High-level overview of user profile and vehicle status.
- **Google Places Integration**: Search and view details of nearby garages on an interactive map.
- **AI Diagnosis**: Conversational AI interface for diagnosing vehicle problems.
- **Secure Auth Flow**: Seamless login and signup experience with protected routes.
- **Tailwind CSS**: Utility-first styling for a sleek, modern UI.

## 🛠️ Tech Stack

- **React 19**: Core framework.
- **Vite**: Ultra-fast build tool and dev server.
- **Redux Toolkit**: Centralized state management for user data and application state.
- **Tailwind CSS**: Modern styling and design tokens.
- **React Router 7**: Robust routing for multi-page navigation.
- **Axios**: Promised-based HTTP client for API requests.

## 📂 Project Structure

```bash
src/
├── components/     # Reusable UI components (Navbar, Buttons, etc.)
├── pages/          # Page-level components (Home, Dashboard, Login)
├── store/          # Redux state configuration and slices
├── layouts/        # Shared layouts for consistent page structure
├── assets/         # Images, icons, and global styles
└── App.jsx         # Main application entry and routing
```

## 🚀 Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

---
Developed using modern React best practices.
