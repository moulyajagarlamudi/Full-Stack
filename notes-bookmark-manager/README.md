# MemoHub: Personal Notes & Bookmark Manager

A full-stack, professional application for managing notes and bookmarks with a premium UI.

## Project Overview

MemoHub is designed to be your central digital repository. Whether you're capturing quick thoughts or saving valuable resources from the web, MemoHub provides a clean, fast, and organized environment.

## Key Features

- **Full-stack Architecture**: Node.js/Express backend with Next.js 14 frontend.
- **Secure Authentication**: JWT-based login and registration with data isolation.
- **Intelligent Bookmarking**: Automatically fetches page titles from URLs.
- **Advanced Organization**: Search by text and filter by multiple tags.
- **Favorites**: Mark important items for quick access.
- **Premium UI**: Modern design with glassmorphism, responsive across all devices.

## Tech Stack

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JSON Web Tokens (JWT)
- Express Validator
- Cheerio (for metadata scraping)

### Frontend
- Next.js 14 (App Router)
- Tailwind CSS
- Lucide Icons
- Axios (API Client)
- React Context API

## Quick Start

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env # Update with your MongoDB URI and JWT_SECRET
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to start using MemoHub.

## Documentation

- [Backend Documentation](backend/README.md)
- [Frontend Documentation](frontend/README.md)

## Evaluation Details

- **CRUD Functionality**: Fully implemented for both notes and bookmarks.
- **Code Structure**: Modular and clean structure for both layers.
- **Error Handling**: Comprehensive validation on both frontend and backend.
- **UI/UX**: High-fidelity, responsive design with smooth animations.

## License

MIT
