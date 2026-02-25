# Vehicle Service App - Full Stack Application

A comprehensive full-stack platform designed to simplify vehicle maintenance and service management. The application features user authentication, a garage locator, an AI-powered diagnostic assistant, and a personalized user dashboard.

## 🚀 Key Features

- **User Authentication**: Secure signup and login with JWT-based sessions.
- **AI Diagnostic Assistant**: Get AI-powered insights into vehicle issues.
- **Garage Locator**: Find nearby garages and view detailed information using Google Places integration.
- **User Dashboard**: Manage your profile, vehicles, and service history.
- **Media Uploads**: Secure profile photo uploads integrated with AWS S3.
- **Responsive Design**: Modern, mobile-friendly UI built with Tailwind CSS.

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js (Vite)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT & Bcryptjs
- **File Storage**: AWS S3
- **Environment Management**: Dotenv

## 📂 Project Structure

```bash
vehicle-service-app/
├── frontend/          # React frontend application
├── backend/           # Node.js/Express backend API
└── .github/           # CI/CD workflows
```

## ⚙️ Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local or Atlas)
- AWS Account (for S3 storage)
- Google Maps API Key (for Places API)

## 🛠️ Setup Instructions

### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file based on the environment requirements.
4. Run the development server: `npm run dev`

### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file for API URLs.
4. Run the development server: `npm run dev`

---
Developed as a modern solution for vehicle owners.
