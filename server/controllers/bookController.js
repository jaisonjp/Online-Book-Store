import asyncHandler from 'express-async-handler';
import { Book } from '../models/Book.js';
import { Review } from '../models/Review.js';

export const getBooks = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.pageSize) || 12;
  const page = Number(req.query.page) || 1;
  const keyword = req.query.keyword
    ? { title: { $regex: req.query.keyword, $options: 'i' } }
    : {};
  const count = await Book.countDocuments({ ...keyword });
  const books = await Book.find({ ...keyword })
    .limit(pageSize)
    .skip(pageSize * (page - 1));
  res.json({ books, page, pages: Math.ceil(count / pageSize), total: count });
});

export const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (book) return res.json(book);
  res.status(404);
  throw new Error('Book not found');
});

export const createBook = asyncHandler(async (req, res) => {
  const { title, author, description, category, price, countInStock, image } = req.body;
  const book = new Book({
    title: title ?? 'Untitled',
    author: author ?? 'Unknown',
    description: description ?? '',
    category: category ?? 'General',
    price: price ?? 0,
    countInStock: countInStock ?? 0,
    image: image ?? '',
    createdBy: req.user?._id
  });
  const created = await book.save();
  res.status(201).json(created);
});

export const updateBook = asyncHandler(async (req, res) => {
  const { title, author, description, category, price, countInStock, image } = req.body;
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  book.title = title ?? book.title;
  book.author = author ?? book.author;
  book.description = description ?? book.description;
  book.category = category ?? book.category;
  book.price = price ?? book.price;
  book.countInStock = countInStock ?? book.countInStock;
  book.image = image ?? book.image;
  const updated = await book.save();
  res.json(updated);
});

export const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  await book.deleteOne();
  res.json({ message: 'Book removed' });
});

export const createBookReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const book = await Book.findById(req.params.id);
  if (!book) {
    res.status(404);
    throw new Error('Book not found');
  }
  const reviewExists = await Review.findOne({ user: req.user._id, book: book._id });
  if (reviewExists) {
    res.status(400);
    throw new Error('Book already reviewed by this user');
  }
  const review = await Review.create({
    user: req.user._id,
    book: book._id,
    name: req.user.name,
    rating: Number(rating),
    comment
  });
  // recompute rating
  const stats = await Review.aggregate([
    { $match: { book: book._id } },
    { $group: { _id: '$book', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);
  const { avg = 0, count = 0 } = stats[0] || {};
  book.rating = avg;
  book.numReviews = count;
  await book.save();
  res.status(201).json(review);
});


