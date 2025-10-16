import express from 'express';
import { admin, protect } from '../middleware/authMiddleware.js';
import { createBook, deleteBook, getBookById, getBooks, updateBook, createBookReview } from '../controllers/bookController.js';

const router = express.Router();

router.route('/')
  .get(getBooks)
  .post(protect, admin, createBook);

router.route('/:id')
  .get(getBookById)
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

router.route('/:id/reviews').post(protect, createBookReview);

export default router;


