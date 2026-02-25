# Vehicle Service App - Backend API

The backend for the Vehicle Service App is a RESTful API built with Node.js, Express, and MongoDB. It handles authentication, data management, AI integrations, and file storage.

## 🏗️ Architecture

- **Entry Point**: `index.js`
- **Controllers**: Logic for handling requests (Auth, Admin, AI, Places).
- **Models**: Mongoose schemas for MongoDB (User, Vehicle).
- **Routes**: API endpoint definitions.
- **Middlewares**: Authentication guards and error handling.
- **Services**: External API integrations (AWS, AI).

## 🔌 API Endpoints (Prefix: `/api`)

### Authentication (`/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Authenticate and receive a JWT safely via cookies.
- `GET /me`: Get current user profile.

### Admin (`/admin`)
- Role-based endpoints for system management.

### Places (`/places`)
- Integration with Google Places to fetch nearby automotive services.

### AI (`/ai`)
- AI-powered diagnostic endpoints for vehicle troubleshooting.

## 🛠️ Tech Stack & Utilities

- **Express.js**: Web framework.
- **Mongoose**: MongoDB object modeling.
- **JWT**: Secure token-based authentication.
- **AWS SDK**: S3 integration for pre-signed URLs and file uploads.
- **Bcryptjs**: Password hashing.
- **Multer**: Handling file uploads (if used for local storage or buffering).

## 🚀 Setup & Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file with:
   - `PORT`: Server port (default 5000)
   - `MONGO_URI`: MongoDB connection string
   - `JWT_SECRET`: Secret for token signing
   - `AWS_ACCESS_KEY_ID`: AWS credentials
   - `AWS_SECRET_ACCESS_KEY`: AWS credentials
   - `S3_BUCKET_NAME`: AWS S3 bucket name
   - `PLACES_API_KEY`: Google Places API Key

3. **Run Server**:
   - Production: `npm start`
   - Development: `npm run dev` (uses nodemon)
