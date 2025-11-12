import experess from "express";
import {
  createBook,
  deleteBook,
  getBookById,
  getBooks,
  updateBook,
  updateBookCover,
} from "../controller/book.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
const router = experess.Router();

router.use(isAuthenticated);
router.post("/", createBook);
router.get("/", getBooks);
router.get("/:id", getBookById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
router.put("/cover/:id", upload, updateBookCover);

export default router;
