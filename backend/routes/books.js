const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Book = require('../models/Book');
const Request = require('../models/Request');

// ─── Multer Config ─────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extOk = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeOk = allowedTypes.test(file.mimetype);
  if (extOk && mimeOk) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (jpg, jpeg, png, gif, webp) are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// ─── POST /api/books/request/:id  (must be BEFORE /:id routes) ─────────────────
router.post('/request/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    book.count += 1;
    await book.save();

    // Log the request in the Requests collection
    const requestLog = new Request({
      bookTitle: book.title,
      requestedBy: req.body.requestedBy || 'Anonymous',
      date: new Date(),
    });
    await requestLog.save();

    res.json({ message: 'Book requested successfully!', book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── POST /api/books  ─── Add book or increment count ──────────────────────────
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, author } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }

    // Check if book already exists (case-insensitive)
    let book = await Book.findOne({
      title: { $regex: new RegExp('^' + title.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i') },
    });

    if (book) {
      // Book exists → increment count
      book.count += 1;
      if (req.file) book.image = req.file.filename;
      await book.save();
      return res.status(200).json({ message: 'Book already exists – count updated!', book });
    } else {
      // Book does not exist → create new entry
      book = new Book({
        title: title.trim(),
        author: author.trim(),
        count: 1,
        image: req.file ? req.file.filename : '',
      });
      await book.save();
      return res.status(201).json({ message: 'Book added successfully!', book });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── GET /api/books  ─── Fetch all books with optional filter ──────────────────
router.get('/', async (req, res) => {
  try {
    const { filter } = req.query;
    let query = {};

    if (filter === 'low') {
      query = { count: { $lt: 5 } };
    } else if (filter === 'medium') {
      query = { count: { $gte: 5, $lte: 10 } };
    } else if (filter === 'high') {
      query = { count: { $gt: 10 } };
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    // Aggregation for stats
    const totalBooks = await Book.countDocuments();
    const totalRequestsAgg = await Book.aggregate([
      { $group: { _id: null, total: { $sum: '$count' } } },
    ]);

    res.json({
      books,
      stats: {
        totalBooks,
        totalRequests: totalRequestsAgg[0]?.total || 0,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── PUT /api/books/:id  ─── Update book ───────────────────────────────────────
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, author } = req.body;
    const updateData = {};

    if (title) updateData.title = title.trim();
    if (author) updateData.author = author.trim();
    if (req.file) updateData.image = req.file.filename;

    const book = await Book.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!book) return res.status(404).json({ error: 'Book not found' });

    res.json({ message: 'Book updated successfully!', book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE /api/books/:id  ─── Delete book ────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ error: 'Book not found' });

    res.json({ message: 'Book deleted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
