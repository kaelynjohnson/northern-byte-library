// book.routes.js - maps book API addresses to their controller functions
// Signed-in users can view books; only admins can add, edit, or delete
import express from "express";
import bookController from "../controllers/book.controller.js";
import authController from "../controllers/auth.controller.js";

const router = express.Router();

// Routes for /api/books
router
  .route("/api/books")
  .get(authController.requireSignin, bookController.getAllBooks)
  .post(
    authController.requireSignin,
    authController.requireAdmin,
    bookController.createBook
  )
  .delete(
    authController.requireSignin,
    authController.requireAdmin,
    bookController.deleteAllBooks
  );

// Routes for /api/books/:id
router
  .route("/api/books/:id")
  .get(authController.requireSignin, bookController.getBookById)
  .put(
    authController.requireSignin,
    authController.requireAdmin,
    bookController.updateBookById
  )
  .delete(
    authController.requireSignin,
    authController.requireAdmin,
    bookController.deleteBookById
  );

export default router;