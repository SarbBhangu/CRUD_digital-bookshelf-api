const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const createdBook = await Book.create(req.body);
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/seed", async (req, res) => {
  try {
    const book = await Book.create({
      title: "The Alchemist",
      author: "Paulo Coelho",
      publishedYear: 1988,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    res.status(400).json({ error: "Invalid book ID" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ error: "Invalid book ID" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted", deletedBook });
  } catch (error) {
    res.status(400).json({ error: "Invalid book ID" });
  }
});



module.exports = router;

