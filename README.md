# 📚 Library Management System — MERN Stack

> Minor Project | Full-Stack Web Development with MERN | CSE 3839 | SOA University

---

## 🧰 Prerequisites

Make sure the following are installed on your machine:

| Tool      | Version    |
|-----------|------------|
| Node.js   | v16+       |
| MongoDB   | v5+ (Community) |
| npm       | v8+        |

---

## 🚀 How to Run (Step by Step)

### Step 1 — Start MongoDB

Open a terminal and run:

```
mongod
```

> If MongoDB is installed as a service, it may already be running. You can verify by opening MongoDB Compass and connecting to `mongodb://localhost:27017`.

---

### Step 2 — Start the Backend Server

Open a **new terminal** and run:

```bash
cd backend
npm install
npm run dev
```

The backend will start on **http://localhost:5000**

You should see:
```
✅ MongoDB connected to library_db
🚀 Server running on http://localhost:5000
```

---

### Step 3 — Start the Frontend

Open another **new terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

The React app will start on **http://localhost:3000**

---

### Step 4 — Open in Browser

Go to: **http://localhost:3000**

---

## 📁 Project Structure

```
library-management/
├── backend/
│   ├── models/
│   │   ├── Book.js          ← Book schema (title, author, count, image)
│   │   └── Request.js       ← Request log schema
│   ├── routes/
│   │   └── books.js         ← All REST API routes
│   ├── uploads/             ← Uploaded book cover images stored here
│   ├── server.js            ← Express app entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx       ← Top navigation bar
│   │   │   └── BookCard.jsx     ← Individual book card
│   │   ├── pages/
│   │   │   ├── Home.jsx         ← Home/dashboard page (route: /)
│   │   │   ├── BooksPage.jsx    ← Book list with filters (route: /books)
│   │   │   └── AddBookPage.jsx  ← Add/edit book form (route: /add-book, /edit-book/:id)
│   │   ├── App.jsx              ← Router setup
│   │   ├── main.jsx             ← React entry point
│   │   └── index.css            ← All styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🔌 REST API Reference

| Method | Endpoint                    | Description                                      |
|--------|-----------------------------|--------------------------------------------------|
| GET    | `/api/books`                | Fetch all books (supports `?filter=low/medium/high`) |
| POST   | `/api/books`                | Add book (or increment count if title exists)    |
| PUT    | `/api/books/:id`            | Update book title/author/image                   |
| DELETE | `/api/books/:id`            | Delete a book                                    |
| POST   | `/api/books/request/:id`    | Request a book (increments count + logs request) |

---

## 🗄️ MongoDB Collections

### `books`
| Field     | Type   | Description                          |
|-----------|--------|--------------------------------------|
| title     | String | Book title                           |
| author    | String | Author name                          |
| count     | Number | Number of times the book was requested |
| image     | String | Filename of the uploaded cover image |

### `requests`
| Field       | Type   | Description               |
|-------------|--------|---------------------------|
| bookTitle   | String | Title of the requested book |
| requestedBy | String | Name of requester          |
| date        | Date   | Date of the request        |

---

## ✅ Features Implemented

- [x] Add Book with image upload (multer)
- [x] View all books in a responsive card grid
- [x] If book title already exists → count is incremented (no duplicates)
- [x] Edit book title/author/image
- [x] Delete book with confirmation
- [x] Request a book → increments count + logs in Requests collection
- [x] Filter books by request count (< 5, 5–10, > 10)
- [x] Dynamic UI updates without page reload
- [x] Descriptive page titles (Home, Books, Add Book)
- [x] Clean URL structure (/books, /add-book)
- [x] Alt attributes on all images
- [x] MongoDB aggregation for stats (total books, total requests)
- [x] Responsive design (mobile, tablet, desktop)

---

## 🛠️ Tech Stack

| Layer     | Technology                           |
|-----------|--------------------------------------|
| Frontend  | React 18, React Router v6, Vite      |
| Backend   | Node.js, Express.js                  |
| Database  | MongoDB, Mongoose                    |
| File Upload | Multer                             |
| Styling   | Pure CSS with CSS variables          |
