# Notes App

A full-stack Notes Management application built using React, Node.js, Express, and MongoDB.

## Features

- Create Notes
- View Notes
- Edit Notes
- Delete Notes
- Mark Notes as Completed/Pending
- Filter Notes
- Loading States
- Error Handling
- Responsive UI
- REST API Integration

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

## Project Structure

```
Notes-App/
│
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>
```

### Backend Setup

```bash
cd server
npm install
```

Create `.env`

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string
```

Run backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api/notes
```

Run frontend:

```bash
npm run dev
```

---

## API Endpoints

### Get All Notes

```http
GET /api/notes
```

### Get Single Note

```http
GET /api/notes/:id
```

### Create Note

```http
POST /api/notes
```

### Update Note

```http
PUT /api/notes/:id
```

### Delete Note

```http
DELETE /api/notes/:id
```

### Toggle Note Status

```http
PATCH /api/notes/:id/toggle
```

---

## Screenshots

### Home Page

![Home](D:\Notes-App\screenshots/HOME_PAGE.png)

### Completed Notes

![Completed](D:\Notes-App\screenshots/HOME_PAGE.png)

---

## Author

Made by YASH KUMAR