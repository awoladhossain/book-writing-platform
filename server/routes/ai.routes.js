import express from "express";
import {
  generateChapterContent,
  generateOutline,
} from "../controller/ai.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.use(isAuthenticated);
router.post("/generate-outline", generateOutline);
router.post("/generate-chapter-content", generateChapterContent);
export default router;
