# Samurai Search

Voice-first personal search. Speak it. Find it.

## Features

- **Search quality** — title/path-first ranking, synonym expansion, snippet highlighting
- **Voice** — live interim transcript, clear mic errors, commands: open · copy path · pin · summarize
- **Your files** — drag-drop or open a folder; text + PDF extraction; IndexedDB persistence
- **Results** — pin favorites, copy path, date + type filters, keyboard palette
- **Polish** — mobile-first layout, listening/empty states, fast local index

## Run

```bash
npm install
npm run dev
```

## Deploy

Static Vite build. Any static host works (Vercel, Netlify, GitHub Pages).

```bash
npm run build
```

## Privacy

Indexing and search run in your browser. Files never leave your machine except optional PDF.js CDN load for PDF text extraction.
