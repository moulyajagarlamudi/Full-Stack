# Notes & Bookmark Manager - Backend API

A RESTful API built with Node.js, Express, and MongoDB for managing personal notes and bookmarks.

## Features

- ✅ User authentication with JWT
- ✅ CRUD operations for notes and bookmarks
- ✅ Search functionality with text queries
- ✅ Tag-based filtering
- ✅ Favorites system
- ✅ Auto-fetch bookmark titles from URLs
- ✅ Input validation and error handling
- ✅ User data isolation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Password Hashing**: bcryptjs
- **Web Scraping**: axios + cheerio (for metadata fetching)

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Update the values:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/notes-bookmark-manager
     JWT_SECRET=your_secure_secret_key
     NODE_ENV=development
     ```

4. **Start MongoDB**:
   - If using local MongoDB:
     ```bash
     mongod
     ```
   - Or use MongoDB Atlas (cloud) and update the `MONGODB_URI`

5. **Run the server**:
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Documentation

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com"
  }
}
```

---

### Notes API

All notes endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer your_jwt_token
```

#### Create Note
```http
POST /api/notes
Content-Type: application/json
Authorization: Bearer your_jwt_token

{
  "title": "My Note",
  "content": "Note content here",
  "tags": ["work", "important"],
  "isFavorite": false
}
```

#### Get All Notes
```http
GET /api/notes
Authorization: Bearer your_jwt_token

# With search query
GET /api/notes?q=searchterm

# With tag filtering
GET /api/notes?tags=work,personal

# Get only favorites
GET /api/notes?favorites=true

# Combined
GET /api/notes?q=meeting&tags=work&favorites=true
```

#### Get Single Note
```http
GET /api/notes/:id
Authorization: Bearer your_jwt_token
```

#### Update Note
```http
PUT /api/notes/:id
Content-Type: application/json
Authorization: Bearer your_jwt_token

{
  "title": "Updated Title",
  "content": "Updated content",
  "tags": ["updated"],
  "isFavorite": true
}
```

#### Delete Note
```http
DELETE /api/notes/:id
Authorization: Bearer your_jwt_token
```

---

### Bookmarks API

All bookmarks endpoints require authentication.

#### Create Bookmark
```http
POST /api/bookmarks
Content-Type: application/json
Authorization: Bearer your_jwt_token

{
  "url": "https://example.com",
  "title": "Example Site",
  "description": "A great website",
  "tags": ["resources", "web"],
  "isFavorite": false
}
```

**Note**: If `title` is empty, the API will automatically fetch the page title from the URL.

#### Get All Bookmarks
```http
GET /api/bookmarks
Authorization: Bearer your_jwt_token

# With search query
GET /api/bookmarks?q=searchterm

# With tag filtering
GET /api/bookmarks?tags=resources,tools

# Get only favorites
GET /api/bookmarks?favorites=true
```

#### Get Single Bookmark
```http
GET /api/bookmarks/:id
Authorization: Bearer your_jwt_token
```

#### Update Bookmark
```http
PUT /api/bookmarks/:id
Content-Type: application/json
Authorization: Bearer your_jwt_token

{
  "url": "https://example.com",
  "title": "Updated Title",
  "description": "Updated description",
  "tags": ["updated"],
  "isFavorite": true
}
```

#### Delete Bookmark
```http
DELETE /api/bookmarks/:id
Authorization: Bearer your_jwt_token
```

---

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `404` - Not Found
- `500` - Server Error

Error response format:
```json
{
  "error": "Error message here"
}
```

Validation errors:
```json
{
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

## Project Structure

```
backend/
├── models/
│   ├── User.js          # User model with password hashing
│   ├── Note.js          # Note model
│   └── Bookmark.js      # Bookmark model with URL validation
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── notes.js         # Notes CRUD routes
│   └── bookmarks.js     # Bookmarks CRUD routes
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   └── validation.js    # Input validation rules
├── utils/
│   └── metadataFetcher.js  # URL metadata fetching utility
├── server.js            # Main server file
├── .env                 # Environment variables (not in git)
├── .env.example         # Environment template
└── package.json         # Dependencies
```

## Testing with cURL

### Register and Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Create Note
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Note","content":"This is a test","tags":["test"]}'
```

### Create Bookmark
```bash
curl -X POST http://localhost:5000/api/bookmarks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"url":"https://github.com","title":"GitHub","tags":["dev"]}'
```

## Development

- Use `npm run dev` for development with auto-reload (nodemon)
- The server will restart automatically when you make changes
- Check console for MongoDB connection status and any errors

## Security Notes

- Always use a strong `JWT_SECRET` in production
- Use HTTPS in production
- Keep dependencies updated
- Never commit `.env` file to version control
- Passwords are hashed using bcrypt before storage

## License

MIT
