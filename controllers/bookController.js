// controllers/bookController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// C - Create a new book
exports.createBook = async (req, res) => {
  try {
    const { title, author, publishedYear } = req.body;
    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        publishedYear: parseInt(publishedYear),
      },
    });
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ error: 'Cannot create book' });
  }
};

// R - Read all books
exports.getAllBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: 'Cannot fetch books' });
  }
};

// R - Read a single book by ID
exports.getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id: parseInt(id) },
    });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ error: 'Cannot fetch book' });
  }
};

// U - Update a book by ID
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publishedYear } = req.body;
    const updatedBook = await prisma.book.update({
      where: { id: parseInt(id) },
      data: {
        title,
        author,
        publishedYear: parseInt(publishedYear),
      },
    });
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(404).json({ error: 'Book not found' });
  }
};

// D - Delete a book by ID
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.book.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(404).json({ error: 'Book not found' });
  }
};