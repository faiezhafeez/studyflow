# StudyFlow

A calm, responsive study space: clear notes, highlights and bookmarks in a Study Bag, and quick practice quizzes.

StudyFlow is a standalone project. It is not part of the AIOU Coaching repository or its GitHub Pages site.

## Deploy

GitHub Pages publishes the app from this repository:
https://faiezhafeez.github.io/studyflow/

Every push to `main` builds the app with `npm run build` and deploys `dist/` through GitHub Actions (`.github/workflows/deploy-pages.yml`). You can also run the workflow by hand from the Actions tab.

## Run

```bash
cd studyflow
npm install
npm run dev     # http://localhost:3001
npm run build   # production build in dist/
```

## What is inside

- `src/pages/` — Library page and Topic page (Read + Practice tabs).
- `src/components/` — Header, reading progress bar, search dialog (Cmd/Ctrl+K), Study Bag drawer, quiz, topic card.
- `src/lib/store.jsx` — theme, Study Bag, completion, quiz results, streak (saved in `localStorage`).
- `src/data/library.js` — original study notes and quiz questions.

## Notes

- Light and dark theme follow the system at first, then the user's toggle.
- All progress, highlights and bookmarks stay in the browser. Nothing is sent to a server.
- Text selection inside a note shows a "Highlight" button. Highlights and saved topics appear in the Study Bag.
