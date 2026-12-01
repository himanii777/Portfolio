# LoRA The Explorer

Personal site of Himani Paudayal: LLM research and computer vision.
Live at https://himanip.vercel.app

## Run it locally

```bash
npm install
npm run dev
```

## Where to edit things

- `src/data/experience.js`: jobs, research roles and dates
- `src/data/projects.js`: project cards and the pop up text for each one
- `src/components/Sidebar.jsx`: name, title, short intro, "Currently" line and the menu
- `src/components/About.jsx`: the about paragraphs
- `src/components/Skills.jsx`: skill rows
- `src/App.css` and `src/index.css`: all styling. Colours are the variables at the top of `index.css`.

Built with React and Vite. Pushing to `main` deploys on Vercel; `vercel.json` makes direct links like `/projects/spectral-lora` work.
