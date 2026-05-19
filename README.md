# ◈ Focus — Personal Productivity Dashboard
### A Beginner-Friendly Vanilla TypeScript Learning Project

---

## 🎓 What You'll Learn

This project teaches TypeScript fundamentals through a **real, working application** — no hand-wavy examples.

| Concept | Where to Find It |
|---|---|
| Variables & Primitive Types | Top of `src/app.ts`, `const`/`let` declarations |
| Interfaces & Enums | Section 1 — `Task`, `WeatherData`, `Priority`, `FilterType` |
| Arrays: map, filter, find, reduce | `toggleTaskComplete`, `clearCompletedTasks`, `updateStats` |
| DOM Manipulation & Type Assertions | Section 2 — all `getElementById` calls |
| Event Delegation | `initTaskManagerEvents` — one listener, many elements |
| Conditionals & Loops | `getFilteredTasks` (switch), `renderTaskList` (forEach) |
| Local Storage | `saveTasksToStorage`, `loadTasksFromStorage` |
| Async/Await & Fetch | `fetchWeather`, `fetchQuote` with try/catch/finally |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (v18+ recommended)
- A code editor ([VS Code](https://code.visualstudio.com/) highly recommended)

### Setup

```bash
# 1. Install dependencies (just TypeScript!)
npm install

# 2. Start the TypeScript compiler in watch mode
#    It will recompile automatically every time you save a .ts file
npm run watch
```

### Running the App

Open `index.html` directly in your browser, or use a simple static server:

```bash
# Option A: VS Code Live Server extension (recommended — install it!)
# Right-click index.html → "Open with Live Server"

# Option B: Python (if you have it)
python3 -m http.server 8080
# Then open http://localhost:8080

# Option C: npx serve
npx serve .
```

---

## 📁 Project Structure

```
productivity-dashboard/
├── index.html          ← HTML structure (the blueprint)
├── style.css           ← Styling (the skin)
├── src/
│   └── app.ts          ← TypeScript source (the brain) ← EDIT THIS
├── dist/
│   ├── app.js          ← Compiled output (auto-generated, don't edit)
│   └── app.js.map      ← Source map (lets DevTools show TypeScript)
├── tsconfig.json       ← TypeScript compiler configuration
└── package.json        ← Project metadata & scripts
```

---

## 🔍 Learning Tips

### Use Browser DevTools (F12)
- **Console tab**: Watch the `console.log` messages as you interact with the app. They narrate every major action!
- **Sources tab**: Navigate to `src/app.ts` — you'll see your original TypeScript (not the compiled JS) thanks to source maps!
- **Application tab** → Local Storage: Watch your tasks persist in real time.
- **Network tab**: Catch the Fetch API calls to the weather & quote APIs.

### Try the Debugger
Find the `// debugger;` comment in `saveTasksToStorage` and `fetchWeather`. Remove the `//` and refresh — the browser will pause execution there, letting you inspect every variable.

### Experiment!
- Add a `dueDate: Date` field to the `Task` interface and see how TypeScript immediately tells you everywhere you need to update.
- Try changing `Priority.High = "high"` to `Priority.High = "urgent"` and watch how the type safety propagates.
- Add a new filter button for `high` priority tasks.

---

## 🌐 APIs Used (Free, No Key Required!)

| API | Purpose | Docs |
|---|---|---|
| [Open-Meteo Geocoding](https://geocoding-api.open-meteo.com) | City name → Coordinates | [Docs](https://open-meteo.com/en/docs/geocoding-api) |
| [Open-Meteo Weather](https://api.open-meteo.com) | Coordinates → Weather | [Docs](https://open-meteo.com/en/docs) |
| [Quotable](https://api.quotable.io) | Random inspirational quotes | [Docs](https://github.com/lukePeavey/quotable) |

---

## 📦 Build Scripts

```bash
npm run build   # Compile TypeScript once
npm run watch   # Compile and watch for changes (use this during development!)
npm run serve   # Serve the built site locally
```

---

## 🚀 Deployment Guide

### Quick Deploy (5 Minutes)

Your Focus Dashboard is a static site — it can be deployed to any static host for **free**.

#### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel login
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for auto-deploy on every push.

#### Option 2: Netlify Drag & Drop

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop your project folder

#### Option 3: GitHub Pages

1. Push to GitHub
2. Go to **Settings** → **Pages**
3. Source: Deploy from branch → `main` → `/root`
4. Your site: `https://YOUR_USERNAME.github.io/focus-dashboard`

> See [`DEPLOYMENT_GUIDE.md`](./DEPLOYMENT_GUIDE.md) for the **complete** full-stack deployment guide (React, Node.js backend, database, CI/CD, custom domains).

---

*Happy learning! Remember: the best way to understand TypeScript is to break things on purpose and read the error messages — they're incredibly helpful.*
