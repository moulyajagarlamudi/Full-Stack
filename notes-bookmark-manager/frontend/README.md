# Notes & Bookmark Manager - Frontend

A professional, responsive Next.js application for managing your personal notes and bookmarks.

## Features

- ✅ Modern, premium UI with Tailwind CSS
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Smooth animations and transitions
- ✅ JWT Authentication with protected routes
- ✅ CRUD operations for Notes and Bookmarks
- ✅ Real-time search and tag filtering
- ✅ Favorites management
- ✅ Auto-fetch website titles for bookmarks
- ✅ Glassmorphism design elements

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **API Client**: Axios
- **State Management**: React Context API (Homegrown)
- **Animations**: CSS Keyframes + Tailwind Transitions

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend server running (default: http://localhost:5000)

## Installation

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Visit `http://localhost:3000`

## Project Structure

```
frontend/
├── app/
│   ├── notes/          # Notes list & management
│   ├── bookmarks/      # Bookmarks list & management
│   ├── layout.js       # Root layout & providers
│   ├── page.js         # Landing / Auth page
│   └── globals.css     # Global styles & design tokens
├── components/
│   ├── Navigation.js   # Responsive nav bar
│   ├── NoteCard.js     # Individual note card
│   └── BookmarkCard.js # Individual bookmark card
├── context/
│   └── AuthContext.js  # Global auth state & logic
├── lib/
│   └── api.js          # Axios client with interceptors
└── public/             # Static assets
```

## UI/UX Highlights

- **Aesthetics**: soft slate/indigo color palette with subtle gradients.
- **Micro-interactions**: hover scales, smooth transitions, and loading states.
- **Glassmorphism**: UI blocks use semi-transparent backgrounds with backdrop blur.
- **Animations**: slide-in transitions for page elements and modal scaling.

## Responsive Design

The app is fully responsive:
- **Mobile**: Hamburger menu, single column cards.
- **Tablet**: Optimized grid layout (2 columns).
- **Desktop**: Full navigation, 3 columns grid.

## License

MIT
