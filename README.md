# TaskFlow — Premium MERN Task Tracker

A full-stack Task Tracker application built with the MERN stack. It features a premium, visually stunning frontend inspired by modern design agencies with a dark glassmorphic theme, elegant typography, smooth animations, and a 3D floating React Three Fiber model.

## LIVE : https://taskflow-app-gt8c.onrender.com/

## Features
- **Premium UI:** Dark glassmorphic design, smooth Framer Motion animations.
- **3D Hero Background:** Floating wireframe icosahedron using `@react-three/fiber` with interactive hover states.
- **Full CRUD:** Create, View, Update, and Delete tasks.
- **Filtering & Sorting:** Filter by status/priority, sort by date/title.
- **Responsive:** Fully responsive with an animated hamburger mobile menu.
- **Form Validation & Toasts:** Robust validation and animated toast notifications.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS v4, Framer Motion, React Three Fiber.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose).

---

## Local Setup

### 1. Database Access (MongoDB Atlas)
You will need a MongoDB Atlas cluster.
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free cluster.
3. Under "Database Access", create a user and password.
4. Under "Network Access", allow your IP (or `0.0.0.0/0` for all).
5. Click "Connect" -> "Connect your application" and copy the connection string.
6. Replace `<username>` and `<password>` in the connection string.

For this project, update `server/.env.example` to `server/.env` and paste your connection string:
```env
PORT=5000
MONGO_URI=mongodb+srv://<your_username>:<your_password>@cluster0.xxxxx.mongodb.net/taskflow?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

### 2. Run Backend
```bash
cd server
npm install
npm run dev
```

### 3. Run Frontend
Open a new terminal:
```bash
cd client
npm install --legacy-peer-deps
npm run dev
```

---

## Deployment Instructions

### 1. Backend Deployment (Render.com)
1. Push your code to a GitHub repository.
2. Create an account on [Render.com](https://render.com/).
3. Click **New** -> **Web Service**.
4. Connect your GitHub repository.
5. Setup the service:
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `node server.js`
6. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB connection string.
   - `CLIENT_URL`: The URL where your frontend will be deployed (you can add this later).
7. Deploy and copy the Render URL.

### 2. Frontend Deployment (Vercel)
1. Before deploying, update the `VITE_API_URL` environment variable to point to your deployed backend URL.
   - In your Vercel project settings, add the Environment Variable:
     - Key: `VITE_API_URL`
     - Value: `https://your-backend.onrender.com`
2. Connect your GitHub repo to [Vercel](https://vercel.com/).
3. Setup the Vercel project:
   - Framework Preset: `Vite`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy the frontend.

> **Note:** Once the frontend is deployed, update your backend's `CLIENT_URL` environment variable on Render to point to your Vercel URL to avoid CORS issues.
