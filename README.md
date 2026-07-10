# Global Village 2026

A modern, interactive landing page for AIESEC Egypt's Global Village event.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Configuration

Update event details in `src/data/event.ts`. Override the Google Apps Script URL with:

```
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT/exec
```

## Sections

1. Hero — video background, countdown, CTA
2. About — cultural exchange with parallax images
3. Agenda — scroll-animated timeline
4. Gallery — year tabs with lightbox
5. Location — venue info + Google Maps
6. Register — 3-step form with Google Sheets backend
7. Footer — AIESEC contact and social links
