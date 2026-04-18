# 🔊 Soundboard — MERN App

A mobile-responsive soundboard web app. Upload audio meme files and play them with a single tap.

---

## Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

---

## Setup & Run

### 1. Configure environment

The `.env` file is already included at the root with default values:

```
MONGO_URI=mongodb://localhost:27017/soundboard
PORT=5000
```

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

---

### 2. Install & start the backend

```bash
cd server
npm install
npm run dev
```

Server runs at → **http://localhost:5000**

---

### 3. Install & start the frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

App runs at → **http://localhost:3000**

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/sounds` | Get all uploaded sounds |
| POST | `/api/sounds` | Upload a new audio file |
| DELETE | `/api/sounds/:id` | Delete a sound by ID |

Uploaded files are served statically at `/uploads/<filename>`.

---

## Features

- Upload multiple audio files at once (drag & drop or click)
- Dynamic buttons generated from file names
- Click a button to play the sound
- Click again to stop
- Search/filter sounds by name
- Delete individual sounds
- Mobile responsive grid layout
- Dark mode support

---

## Folder Structure

```
soundboard/
├── .env                    # MongoDB URI + port
├── .gitignore
├── server/
│   ├── index.js            # Express entry point
│   ├── config/db.js        # MongoDB connection
│   ├── models/Sound.js     # Mongoose schema
│   ├── middleware/upload.js # Multer config
│   ├── routes/soundRoutes.js
│   ├── controllers/soundController.js
│   └── uploads/            # Audio files stored here
└── client/
    ├── vite.config.js      # Dev proxy → :5000
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/soundApi.js       # Axios calls
        ├── hooks/useSounds.js    # State + logic
        ├── components/
        │   ├── SoundBoard.jsx    # Grid + search
        │   ├── SoundButton.jsx   # Play button
        │   └── UploadPanel.jsx   # Drag & drop upload
        └── styles/index.css
```
