require("dotenv").config();
const connectDB = require("./db/connection");

const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Digital Bookshelf API is running ✅");
});

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
