# Resume Builder

> Project #55 - [Manzi's 100 GitHub Projects Roadmap](https://github.com/Manzi-ol)

A single-page resume editor with a live A4 preview. Type on the left, watch the
resume update on the right, then print or save as PDF from the browser. Your
work autosaves to `localStorage`, so a refresh does not lose anything.

## Features

- Live preview while you type
- Sections: header, summary, skills, experience, education, projects
- Add and remove experience, education and project entries
- Comma-separated skills and one-bullet-per-line descriptions
- Autosave to `localStorage` with a reset and sample-data button
- Print stylesheet that hides the editor and prints a clean page
- Download the raw resume data as JSON

## Install and run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Save as PDF

Click **Print / Save PDF**, then choose "Save as PDF" in the browser print
dialog. Margins and page size are handled by the print stylesheet.

## Layout

| File | Purpose |
|------|---------|
| `src/App.jsx` | Editor state, preview and print logic |
| `src/styles.css` | Screen and print styles |
| `index.html` | Vite entry |
| `vite.config.js` | Vite + React config |

No backend, no account, no tracking. Everything stays in the browser.

---

Built by [Manzi](https://github.com/Manzi-ol) - Phase 3: AI-Powered.