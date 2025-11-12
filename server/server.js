import "dotenv/config";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import aiRoutes from "./routes/ai.routes.js";
import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());
app.use(cookieParser());
// * middlewares to handle cors
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE", "UPDATE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// * connec to databe
connectDB();

// * static folder for upload
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/server/uploads", express.static(path.join(__dirname, "uploads")));

// *routes

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/ai", aiRoutes);

// * sever start
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
  console.log("Google API Key from server:", process.env.GOOGLE_API_KEY);
});
