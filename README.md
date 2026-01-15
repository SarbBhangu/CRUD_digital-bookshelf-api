# 📚 Digital Bookshelf API

A simple RESTful API built with **Node.js**, **Express**, and **MongoDB (Mongoose)** that demonstrates full CRUD operations.


---

## 🚀 Features

- Connects to MongoDB using Mongoose
- Full CRUD functionality
- Clean project structure
- Environment variable configuration with dotenv

---

## 🛠 Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv

---

## 📂 Project Structure
```
digital-bookshelf-api/
│
├── db/
│ └── connection.js
├── models/
│ └── Book.js
├── routes/
│ └── bookRoutes.js
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```
---

## 📦 API Endpoints

### Create a Book
POST /books

### Get All Books
GET /books

### Get One Book
GET /books/:id

### Update a Book
PUT /books/:id

### Delete a Book
DELETE /books/:id


---

## ⚙️ Setup & Run Locally

1. Clone the repository
2. Install dependencies: 
npm install
3. Create a `.env` file:
PORT=3000
MONGO_URI=your_mongodb_connection_string
4. Start the server:


