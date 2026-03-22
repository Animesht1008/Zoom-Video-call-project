# Zoom

A full stack video conferencing web application (React + Express + Socket.IO + MongoDB).

## Run locally

1. **MongoDB** — Either run MongoDB locally (`mongodb://127.0.0.1:27017/zoom`) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas). Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`.

2. **Backend** (port 8000):

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Frontend** (port 3000):

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000). The app expects the API at `http://localhost:8000` (see `frontend/.env.development`).
