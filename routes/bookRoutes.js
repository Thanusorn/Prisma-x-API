// routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// GET /api/books -> ดึงหนังสือทั้งหมด
router.get('/', bookController.getAllBooks);

// GET /api/books/1 -> ดึงหนังสือ ID ที่ 1
router.get('/:id', bookController.getBookById);

// POST /api/books -> สร้างหนังสือใหม่
router.post('/', bookController.createBook);

// PUT /api/books/1 -> แก้ไขหนังสือ ID ที่ 1
router.put('/:id', bookController.updateBook);

// DELETE /api/books/1 -> ลบหนังสือ ID ที่ 1
router.delete('/:id', bookController.deleteBook);

module.exports = router;