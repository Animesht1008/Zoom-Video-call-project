import "dotenv/config";
import express from "express";
import { createServer } from "node:http";

import { connectToSocket } from "./controllers/socketManager.js";

import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
connectToSocket(server);

const PORT = Number(process.env.PORT) || 8000;
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb://127.0.0.1:27017/zoom";

app.set("port", PORT);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

const start = async () => {
  try {
    const connectionDb = await mongoose.connect(MONGODB_URI);
    console.log(`MONGO connected. Host: ${connectionDb.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.error(
      "Set MONGODB_URI in backend/.env (e.g. Atlas URI or mongodb://127.0.0.1:27017/zoom)"
    );
    process.exit(1);
  }

  server.listen(app.get("port"), () => {
    console.log(`Listening on port ${app.get("port")}`);
  });
};

start();
