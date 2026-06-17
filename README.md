# உழவன் AI — Smart Agriculture Management System (Full Stack)

AI-powered crop recommendation and plant disease detection app, built with React (frontend), Node.js + Express (backend), and MongoDB (database). Uses the Claude API for AI analysis.

## Project structure

```
agri-fullstack/
├── backend/        Node.js + Express API server
│   └── src/
│       ├── config/db.js              MongoDB connection
│       ├── models/User.js            Farmer account schema
│       ├── models/History.js         Saved crop/disease results
│       ├── controllers/authController.js   Signup/login logic
│       ├── controllers/aiController.js     Crop & disease AI logic
│       ├── routes/authRoutes.js
│       ├── routes/aiRoutes.js
│       ├── middleware/auth.js        JWT auth guard
│       └── server.js                 App entry point
└── frontend/       React (Vite) app
    └── src/
        ├── api/client.js             Axios client (auto JWT)
        ├── context/AuthContext.jsx   Login state management
        ├── components/               Header, Footer, ProtectedRoute
        └── pages/                    Home, Login, Signup, Crop, Disease, History
```

## Prerequisites

You need these installed on your computer:
- **Node.js** (v18 or higher) — https://nodejs.org
- **MongoDB** — either install locally (https://www.mongodb.com/try/download/community) or use a free MongoDB Atlas cluster (https://www.mongodb.com/cloud/atlas)
- An **Anthropic API key** — get one at https://console.anthropic.com (Settings → API Keys)

## Setup — Backend

1. Open a terminal in the `backend` folder:
   ```
   cd backend
   npm install
   ```

2. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```

3. Open `.env` and fill in:
   - `MONGODB_URI` — your MongoDB connection string (local default works if MongoDB is running locally: `mongodb://localhost:27017/agri-ai`)
   - `JWT_SECRET` — any long random string (used to sign login tokens)
   - `ANTHROPIC_API_KEY` — your Claude API key
   - `PORT` — leave as 5000 unless you need a different port

4. Start the backend:
   ```
   npm start
   ```
   You should see `✓ MongoDB connected` and `✓ Server running on http://localhost:5000`.

## Setup — Frontend

1. Open a **new terminal** in the `frontend` folder:
   ```
   cd frontend
   npm install
   ```

2. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```
   The default `VITE_API_URL=http://localhost:5000/api` works if your backend is running on port 5000.

3. Start the frontend:
   ```
   npm run dev
   ```

4. Open the URL it gives you (usually **http://localhost:5173**) in your browser.

## How to use

1. Sign up for a new account (name, email, password).
2. Log in.
3. Go to **Crop Recommendation** — enter your soil (N-P-K, pH) and climate (temperature, humidity, rainfall) values, get the top 3 AI-recommended crops.
4. Go to **Disease Detection** — upload a photo of a leaf, get the AI's diagnosis and treatment steps.
5. Go to **History** — see all your past results saved to your account.

## Deploying this for real farmers to use

To make this accessible online (not just on your computer):
- **Backend**: deploy to Render, Railway, or a VPS. Set the environment variables there too.
- **Frontend**: deploy to Vercel or Netlify. Set `VITE_API_URL` to your live backend URL.
- **Database**: use MongoDB Atlas (free tier available) instead of local MongoDB so it works from anywhere.
- Update `FRONTEND_URL` in the backend `.env` to your live frontend URL (for CORS).

## Notes

- Passwords are hashed with bcrypt before being stored — never stored in plain text.
- Login sessions use JWT tokens valid for 30 days.
- Leaf images are sent directly to the Claude API for analysis and are **not** stored on disk — only the AI's text result is saved to history.
- This is an AI-assisted tool. For critical farming decisions, please also consult your local agriculture extension officer.
