# Deployment Guide

This guide describes how to deploy your **Hospital Management System** for free using **MongoDB Atlas** (Database), **Render** (Backend), and **Netlify** (Frontend).

---

## Part 1: Database (MongoDB Atlas)

1.  **Create Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign up.
2.  **Create Cluster**: 
    - Build a **Database**.
    - Select **M0 Free** tier.
    - Choose a provider (AWS) and region close to you.
    - Click **Create**.
3.  **Setup User**:
    - Create a database user (e.g., `admin`) and password. **Remember this password**.
4.  **Network Access**:
    - Go to **Network Access** in the sidebar.
    - Add IP Address -> **Allow Access from Anywhere** (`0.0.0.0/0`). (Required for cloud hosting).
5.  **Get Connection String**:
    - Go back to **Database**.
    - Click **Connect** -> **Drivers**.
    - Copy the connection string. It looks like:
      `mongodb+srv://<username>:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority`
    - Replace `<password>` with your actual password. **Keep this URL safe**.

---

## Part 2: Backend (Render)

1.  **Prepare Code**:
    - Ensure your project is pushed to **GitHub**. (You will need to create a repo and push your `hospital` folder).
2.  **Create Service**:
    - Go to [Render](https://render.com/) and sign up with GitHub.
    - Click **New +** -> **Web Service**.
    - Connect your GitHub repository.
3.  **Configure**:
    - **Root Directory**: `backend` (Important! Your server.js is inside the backend folder).
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js`
4.  **Environment Variables**:
    - Scroll down to **Environment Variables**.
    - Add Key: `MONGO_URI` | Value: (Your MongoDB Atlas connection string from Part 1).
    - Add Key: `PORT` | Value: `5000` (Optional, Render usually handles this but good to have).
5.  **Deploy**:
    - Click **Create Web Service**.
    - Wait for it to deploy. Once done, copy the **onrender.com URL** (e.g., `https://hospital-backend.onrender.com`).

---

## Part 3: Frontend (Netlify)

1.  **Update API URL**:
    - In your local code, go to `frontend/vite.config.js` or wherever you make API calls.
    - **Crucial**: Currently, your React code points to `localhost:5000`. You must change this to your new Render Backend URL.
    - *Better approach*: Create a `.env` file in `frontend/` (e.g., `.env.production`) with `VITE_API_URL=https://your-backend.onrender.com`.
    - Update your axios calls to use this variable: `axios.get(\`\${import.meta.env.VITE_API_URL}/api/doctors\`)`.
    - Push these changes to GitHub.
2.  **Create Site**:
    - Go to [Netlify](https://www.netlify.com/) and sign up.
    - Click **Add new site** -> **Import from existing project**.
    - Select **GitHub** and choose your repo.
3.  **Configure**:
    - **Base directory**: `frontend`
    - **Build command**: `npm run build`
    - **Publish directory**: `dist`
4.  **Deploy**:
    - Click **Deploy Site**.
    - Netlify will build your site and give you a public URL (e.g., `https://hospital-cms.netlify.app`).

---

## Summary
- **Database**: hosted on Atlas.
- **Backend API**: hosted on Render (talks to Atlas).
- **Frontend**: hosted on Netlify (talks to Render).

**Note on Free Tier**: Render's free tier spins down after inactivity. Your first request might take 50+ seconds to load while the server "wakes up".
