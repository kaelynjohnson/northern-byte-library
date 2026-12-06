// book.model.js - Mongoose model describing a book in the library
import mongoose from "mongoose";

const BookSchema = new mongoose.Schema({
  title: { type: String, required: "Title is required", trim: true },
  author: { type: String, required: "Author is required", trim: true },
  genre: { type: String, trim: true },
  year: { type: Number },
  // Whether the book is on the shelf or checked out
  status: {
    type: String,
    enum: ["available", "checked out"],
    default: "available",
  },
});

export default mongoose.model("Book", BookSchema);