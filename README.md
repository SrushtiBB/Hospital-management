# Hospital Management System

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the server:
   ```sh
   npm run dev
   ```
   The backend runs on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the React app:
   ```sh
   npm run dev
   ```
   The frontend runs on `http://localhost:5173`.

### 3. Database
Ensure your MongoDB is running locally at `mongodb://localhost:27017/hospital-management` or update the connection string in `backend/.env` and `backend/config/db.js`.

## Features
- **Admin Login**: Username: `admin`, Password: `admin@123`
- **Dashboard**: Overview of stats.
- **Doctors**: View, Add, Delete (except pre-registered).
- **Patients**: Register, View, Pay.

## Project Structure
- `doctor/`: Root-level doctor logic.
- `patient/`: Root-level patient logic.
- `backend/`: Server and API.
- `frontend/`: React UI.
