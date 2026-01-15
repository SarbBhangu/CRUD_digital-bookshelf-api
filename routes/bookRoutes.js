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

module.exports = router;

