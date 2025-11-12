import Book from "../models/book.model.js";

export const createBook = async (req, res) => {
  try {
    const { title, author, subtitle, chapters } = req.body;
    // console.log(req.body)
    if (!title || !author || !subtitle || !chapters) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }
    const book = await Book.create({
      userId: req.user._id,
      title,
      author,
      subtitle,
      chapters,
    });
    return res.status(200).json({ success: true, book });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    return res.status(200).json({ success: true, books });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const getBookById = async (req, res) => {
  try {
    const bookId = req.params.id;
    console.log(bookId);
    const userId = req.user._id;
    const book = await Book.findById(bookId);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    if (book.userId.toString() !== userId.toString()) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    return res.status(200).json({ success: true, book });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
export const updateBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const userId = req.user._id;
    const book = await Book.findById(bookId);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    if (book.userId.toString() !== userId.toString()) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const updateBook = await Book.findByIdAndUpdate(bookId, req.body, {
      new: true,
    });
    return res.status(200).json({ success: true, updateBook });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const userId = req.user._id;
    const book = await Book.findById(bookId);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    if (book.userId.toString() !== userId.toString()) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    await Book.findByIdAndDelete(bookId);
    return res.status(200).json({ success: true, message: "Book deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const updateBookCover = async (req, res) => {
  try {
    const bookId = req.params.id;
    const userId = req.user._id;
    const book = await Book.findById(bookId);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    if (book.userId.toString() !== userId.toString()) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    if(req.file){
      book.coverImage = `/${req.file.path}`;
    }else{
      return res
      .status(400)
      .json({ success: false, message: "Cover image is required" });
    }
    const updateBook = await book.save();
    return res.status(200).json({ success: true, updateBook });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
