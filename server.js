require("dotenv").config();
const connectDB = require("./db/connection");
const bookRoutes = require("./routes/bookRoutes");
const express = require("express");

const app = express();

app.use(express.json());
app.use("/books", bookRoutes);


app.get("/", (req, res) => {
  res.send("Digital Bookshelf API is running ");
});

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
