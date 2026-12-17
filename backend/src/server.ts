import "reflect-metadata";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource, ensureDatabaseExists } from "./config/data-source";

// Import routes
import authRoutes from "./routes/authRoutes";
import todoRoutes from "./routes/todoRoutes";
import adminRoutes from "./routes/adminRoutes";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/admin", adminRoutes);

// Start server
async function startServer(): Promise<void> {
  try {
    await ensureDatabaseExists();
    await AppDataSource.initialize();
    console.log("✅ MySQL connected via TypeORM");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to connect to MySQL via TypeORM:", err);
    process.exit(1);
  }
}

startServer();

export default app;
