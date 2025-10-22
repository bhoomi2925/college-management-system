import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";

// Routes
import healthRouter from "./routes/health.js";
import authRouter from "./routes/auth.js";
import notesRouter from "./routes/notes.js";
import pyqsRouter from "./routes/pyqs.js";
import chatRouter from "./routes/chat.js";
import schedulesRouter from "./routes/schedules.js";
import noteSubjectRoutes from './routes/noteSubjects.js';
import pyqSubjectRoutes from './routes/pyqSubjects.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:3000";

// Connect MongoDB
connectDB();

// Middlewares
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/notes", notesRouter);
app.use("/api/pyqs", pyqsRouter);
app.use("/api/chat", chatRouter);
app.use("/api/schedules", schedulesRouter);
app.use('/api/note-subjects', noteSubjectRoutes);
app.use('/api/pyq-subjects', pyqSubjectRoutes);

// Root
app.get("/", (_req, res) => {
  res.send("College Management System API is running 🚀");
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ API running at: http://localhost:${PORT}`);
});
