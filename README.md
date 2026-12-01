# Lumen – Grid-Based Image Gallery with Search (React + Vite)

Search and download free photos from the Unsplash API.

## Features
- Live images from the Unsplash API (popular photos + keyword search)
- Category filters: Nature, Animals, Technology, Architecture, Travel
- Responsive CSS Grid layout, hover effects, mobile-friendly controls
- Full-screen lightbox with keyboard navigation (Esc, ← →)
- **Download button** on every image (saves the real file, tracked via Unsplash's download endpoint)
- Loading spinner, empty-state message, missing/invalid API key and rate-limit handling
- "Load more" pagination
- Photographer attribution with UTM links (Unsplash API guidelines)

## Unsplash API setup
1. Create a free account at https://unsplash.com/join
2. Open https://unsplash.com/oauth/applications and click **New Application**
3. Accept the terms and give it a name/description
4. Copy the **Access Key** from your application page

## Run locally
```bash
npm install
cp .env.example .env        # Windows (cmd): copy .env.example .env
# open .env and paste your key:
# VITE_UNSPLASH_ACCESS_KEY=your_real_access_key
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).
Restart `npm run dev` whenever you change `.env`.

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```
src/
├── api/unsplash.js          # fetch, search, download helpers
├── components/              # Header, SearchBar, CategoryFilter, ImageCard,
│                            # ImageGrid, ImageModal, DownloadButton, StatusMessage
├── styles/index.css
├── App.jsx
└── main.jsx
```

Note: Demo-mode Unsplash apps are limited to 50 requests/hour.
