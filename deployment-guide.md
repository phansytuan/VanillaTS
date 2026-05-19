# 🚀 Complete Free Deployment Guide
## Personal Productivity Dashboard — From Local to Live

> **Your project:** Vanilla TypeScript · No backend required · Task Manager + Weather + Quotes  
> **Goal:** Production-quality deployment, zero cost, portfolio-ready

---

## Table of Contents

1. [Architecture Decision](#1-architecture-decision)
2. [Tech Stack Recommendation](#2-tech-stack-recommendation)
3. [Best Free Hosting Platforms](#3-best-free-hosting-platforms)
4. [Project Preparation](#4-project-preparation)
5. [Deploy Frontend — Step by Step](#5-deploy-frontend--step-by-step)
6. [Environment Variables & API Keys](#6-environment-variables--api-keys)
7. [CI/CD with GitHub Actions](#7-cicd-with-github-actions)
8. [Custom Domain (Free)](#8-custom-domain-free)
9. [Production Best Practices](#9-production-best-practices)
10. [Cost & Free Tier Limitations](#10-cost--free-tier-limitations)
11. [Portfolio Quality Checklist](#11-portfolio-quality-checklist)
12. [Common Mistakes to Avoid](#12-common-mistakes-to-avoid)
13. [Master Deployment Checklist](#13-master-deployment-checklist)

---

## 1. Architecture Decision

### Your Current Project (Vanilla TypeScript — Static Site)

Your existing dashboard requires **no backend server at all**. This is a major advantage:

```
┌─────────────────────────────────────────────────┐
│              BROWSER (Client Only)              │
│                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │
│  │  app.ts  │  │ style.css│  │  index.html  │   │
│  └────┬─────┘  └──────────┘  └──────────────┘   │
│       │                                         │
│       ├──→ localStorage  (tasks, state)         │
│       ├──→ Open-Meteo API (weather, free)       │
│       └──→ Quotable API  (quotes, free)         │
└─────────────────────────────────────────────────┘

         Hosted on: Vercel / Netlify / GitHub Pages
         Cost: $0.00 forever
```

This is called a **Static Site** or **JAMstack** architecture. No database, no server, no monthly bill.

---

### If You Upgrade Later (Full-Stack Version)

When you want user accounts, synced tasks across devices, or news feed, here's the recommended architecture:

```
┌──────────────────────────────────────────────────────────────┐
│                        BROWSER                               │
│   React SPA  ──→  Vercel (free hosting)                      │
└───────────────────────────┬──────────────────────────────────┘
                            │ HTTPS / REST or GraphQL
┌───────────────────────────▼──────────────────────────────────┐
│                      BACKEND API                             │
│   Node.js + Express  ──→  Render (free tier)                 │
│                                                              │
│   Responsibilities:                                          │
│   ● User auth (JWT tokens)                                   │
│   ● Task CRUD endpoints                                      │
│   ● Proxy for 3rd-party APIs (hides your API keys)           │
│   ● Rate limiting                                            │
└───────────────────────────┬──────────────────────────────────┘
                            │ Connection string
┌───────────────────────────▼──────────────────────────────────┐
│                      DATABASE                                │
│   PostgreSQL  ──→  Supabase (free tier, 500MB)               │
│                                                              │
│   Tables: users, tasks, categories, sessions                 │
└──────────────────────────────────────────────────────────────┘
                            │ Fetch
┌───────────────────────────▼──────────────────────────────────┐
│                   EXTERNAL APIs                              │
│   ● OpenWeatherMap (1,000 calls/day free)                    │
│   ● NewsAPI (100 calls/day free)                             │
│   ● Quotable (unlimited, no key)                             │
└──────────────────────────────────────────────────────────────┘
```

---

## 2. Tech Stack Recommendation

### Best Stack for Beginners → Professionals in 2025

This is the stack that gets you hired fastest:

```
TIER 1 — LEARN THIS FIRST (your current project uses this!)
┌─────────────────────────────────────────────────────────┐
│  HTML5 + CSS3 + TypeScript                              │
│  Why: The absolute foundation. Every web job requires   │
│  this. TypeScript is now the industry standard.         │
└─────────────────────────────────────────────────────────┘

TIER 2 — ADD AFTER TIER 1 (3–6 months in)
┌─────────────────────────────────────────────────────────┐
│  React + React Router + Tailwind CSS                    │
│  Why: #1 most-demanded frontend skill in job postings.  │
│  Tailwind makes CSS fast and consistent.                │
└─────────────────────────────────────────────────────────┘

TIER 3 — BACKEND (6–12 months in)
┌─────────────────────────────────────────────────────────┐
│  Node.js + Express + PostgreSQL + Prisma ORM            │
│  Why: Same language (JavaScript/TypeScript) across the  │
│  full stack. Prisma gives you type-safe DB queries.     │
└─────────────────────────────────────────────────────────┘

TIER 4 — DEVOPS & DEPLOYMENT (learn as you go)
┌─────────────────────────────────────────────────────────┐
│  Git + GitHub + GitHub Actions + Vercel/Render          │
│  Why: Every team uses Git. CI/CD is a must-know skill.  │
└─────────────────────────────────────────────────────────┘
```

### Why NOT to Start With:

| Skip For Now | Reason |
|---|---|
| Angular | Steep learning curve; React has 3x more jobs |
| Vue | Great, but React leads the market |
| Spring Boot | Java; learn when you need Java specifically |
| GraphQL | Learn REST API first, GraphQL is an optimization |
| MongoDB | PostgreSQL + Prisma is more beginner-friendly and structured |
| Docker/Kubernetes | Valuable but not needed for entry-level deployment |

---

## 3. Best Free Hosting Platforms

### Comparison Table

| Platform | Best For | Free Tier | Limits | Verdict |
|---|---|---|---|---|
| **Vercel** | Frontend / Static sites | ✅ Generous | 100GB bandwidth/mo | ⭐ Best for frontend |
| **Netlify** | Frontend / Static sites | ✅ Generous | 100GB bandwidth/mo | ⭐ Best alternative |
| **GitHub Pages** | Static sites | ✅ Free forever | 1GB storage, 100GB/mo | ✅ Great for portfolios |
| **Render** | Backend APIs | ✅ Free | Spins down after 15min | ✅ Best free backend |
| **Railway** | Backend / DBs | ⚠️ $5 credit/mo | Expires monthly | ✅ Good for prototypes |
| **Supabase** | PostgreSQL DB | ✅ 500MB | 2 free projects | ⭐ Best free database |
| **Firebase** | DB + Auth + Hosting | ✅ Spark plan | Generous limits | ✅ Good all-in-one |
| **MongoDB Atlas** | MongoDB DB | ✅ 512MB | M0 cluster | ✅ Good for MongoDB |
| **Cloudflare Pages** | Frontend | ✅ Unlimited builds | 500 builds/mo | ✅ Fast CDN |

### For Your Current Project (Static Site):

**Winner: Vercel** — One-command deploy, automatic HTTPS, global CDN, TypeScript compile step built in.

**Runner-up: Netlify** — Nearly identical, excellent UI, great for drag-and-drop deploys.

**Budget option: GitHub Pages** — Already built into your GitHub repo, zero setup.

---

## 4. Project Preparation

### Step 1: Prepare Your Repository

```bash
# Make sure you're in your project folder
cd focus-dashboard

# Initialize Git if you haven't already
git init

# Create a .gitignore file (IMPORTANT — don't commit secrets or node_modules!)
```

Create `.gitignore`:
```
# Dependencies — always ignore these
node_modules/

# TypeScript compiled output — Vercel will compile for you
dist/

# Environment variables — NEVER commit these
.env
.env.local
.env.production

# Editor files
.DS_Store
.vscode/settings.json
*.log
```

### Step 2: Add a Build Script for Vercel/Netlify

Update your `package.json`:
```json
{
  "name": "focus-dashboard",
  "version": "1.0.0",
  "scripts": {
    "build": "tsc",
    "watch": "tsc --watch",
    "start": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.4.5"
  }
}
```

### Step 3: Create a `vercel.json` (Optional but Recommended)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".",
  "installCommand": "npm install"
}
```

> **Why no `outputDirectory: dist`?** Because `index.html` is at the root, and it references `dist/app.js` relatively. Vercel serves from the project root.

### Step 4: Push to GitHub

```bash
# Stage all files
git add .

# Make your first commit
git commit -m "feat: initial productivity dashboard — TypeScript + weather + quotes"

# Go to github.com → New Repository → name it "focus-dashboard"
# Then connect your local repo:
git remote add origin https://github.com/YOUR_USERNAME/focus-dashboard.git
git branch -M main
git push -u origin main
```

---

## 5. Deploy Frontend — Step by Step

### Option A: Vercel (Recommended — 5 Minutes)

**Step 1:** Go to [vercel.com](https://vercel.com) and click **Sign Up with GitHub**

**Step 2:** Click **Add New → Project**

**Step 3:** Import your `focus-dashboard` repository from GitHub

**Step 4:** Configure the build settings:
```
Framework Preset:  Other
Build Command:     npm run build
Output Directory:  . (dot — the project root)
Install Command:   npm install
```

**Step 5:** Click **Deploy**

That's it. In ~60 seconds you'll have a live URL like:
`https://focus-dashboard-yourname.vercel.app`

**Every time you push to `main` → Vercel automatically redeploys. Zero extra work.**

---

### Option B: Netlify (Drag & Drop — 2 Minutes)

This is the fastest way to get a live site:

**Step 1:** Run the build locally:
```bash
npm run build
```

**Step 2:** Go to [netlify.com](https://netlify.com) → Sign up → **Sites**

**Step 3:** Drag your entire project folder onto the Netlify drop zone

**Step 4:** Done. You get a URL like `https://random-name-123.netlify.app`

**To connect to GitHub for auto-deploy:**

**Step 1:** In Netlify → Site Settings → Build & Deploy → Link to Git

**Step 2:** Choose GitHub → Select your repository

**Step 3:** Configure:
```
Branch to deploy:  main
Build command:     npm run build
Publish directory: . (dot)
```

---

### Option C: GitHub Pages (Free Forever)

**Step 1:** Add a GitHub Actions workflow (covered in Section 7)

**Step 2:** In your GitHub repo → Settings → Pages → Source: **GitHub Actions**

**Step 3:** Push to `main` → auto-deploy runs → site at:
`https://YOUR_USERNAME.github.io/focus-dashboard`

---

## 6. Environment Variables & API Keys

### Why You Need This

Never hardcode API keys in your source code. Anyone can view your JavaScript in the browser and steal your keys.

### For Your Current Project

Good news: your current project uses **free APIs with no keys** (Open-Meteo, Quotable). No environment variables needed right now.

### When You Add API Keys (e.g., OpenWeatherMap, NewsAPI)

**Locally:**
Create a `.env` file (never commit this!):
```bash
VITE_WEATHER_API_KEY=your_key_here
VITE_NEWS_API_KEY=your_key_here
```

**On Vercel:**
1. Project Settings → Environment Variables
2. Add: `VITE_WEATHER_API_KEY` = `your_key_here`
3. Select environments: Production, Preview, Development
4. Redeploy

**On Netlify:**
1. Site Settings → Environment Variables
2. Add the same variables

**In your TypeScript code:**
```typescript
// Safe way to access environment variables
// (Vite replaces these at build time — they're embedded in the JS)
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string;

if (!API_KEY) {
  console.error("Missing API key! Check your environment variables.");
}
```

### The Backend Proxy Pattern (Most Secure)

When you build the full-stack version, never expose API keys to the browser at all:

```
Browser → Your Backend API → 3rd Party API
           (key lives here,    (key never
            server-side only)   reaches browser)
```

```typescript
// Backend (Node.js/Express) — key is safe here
app.get('/api/weather', async (req, res) => {
  const city = req.query.city as string;
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}`
  );
  const data = await response.json();
  res.json(data);
});

// Frontend — calls YOUR backend, never the 3rd party directly
const weather = await fetch('/api/weather?city=Hanoi');
```

---

## 7. CI/CD with GitHub Actions

CI/CD stands for **Continuous Integration / Continuous Deployment**. The idea: every push to GitHub automatically tests and deploys your code.

### What Happens Without CI/CD:
```
You write code → You manually build → You manually upload → Hope it works
```

### What Happens With CI/CD:
```
You git push → GitHub runs tests → GitHub builds → GitHub deploys → Done
```

### For Vercel & Netlify

These platforms have **built-in CI/CD** — just connecting your GitHub repo is enough. Every push to `main` triggers an auto-deploy. No YAML files needed.

### For GitHub Pages (Manual Setup)

Create this file at `.github/workflows/deploy.yml`:

```yaml
# This workflow runs every time you push to the main branch
name: Build and Deploy

on:
  push:
    branches:
      - main          # Trigger only on pushes to main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest    # Use a fresh Ubuntu virtual machine

    steps:
      # Step 1: Download your code onto the VM
      - name: Checkout repository
        uses: actions/checkout@v4

      # Step 2: Install Node.js on the VM
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'          # Cache node_modules for faster builds

      # Step 3: Install dependencies (npm ci is faster + reproducible)
      - name: Install dependencies
        run: npm ci

      # Step 4: Compile TypeScript → JavaScript
      - name: Build TypeScript
        run: npm run build

      # Step 5: Deploy to GitHub Pages
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./        # Deploy from the root (where index.html is)
```

### Adding TypeScript Type-Check Step (Quality Gate)

Upgrade the workflow to catch type errors before deploying:

```yaml
      # Run after install, before build
      - name: TypeScript type check
        run: npx tsc --noEmit
        # --noEmit means "check types but don't create files"
        # If there are type errors, the deploy STOPS here

      - name: Build TypeScript
        run: npm run build
```

Now if you accidentally push broken TypeScript, the deployment fails and your live site stays unaffected. This is **the real value of CI/CD**.

---

## 8. Custom Domain (Free)

### Free Domain Options

| Provider | Free Domain | Example |
|---|---|---|
| **Vercel** | yourname.vercel.app | Always free, never expires |
| **Netlify** | yourname.netlify.app | Always free, never expires |
| **GitHub Pages** | username.github.io/repo | Always free |
| **Freenom** | yourname.tk / .ml / .ga | Free for 1 year (limited reliability) |
| **js.org** | yourproject.js.org | Free for open-source JS projects |

### Connect a Custom Domain to Vercel

If you buy a domain (recommended — `.com` costs ~$10/year on Namecheap):

**Step 1:** In Vercel → Project Settings → Domains → Add `yourdomain.com`

**Step 2:** Vercel gives you DNS records like:
```
Type: A     Name: @    Value: 76.76.21.21
Type: CNAME Name: www  Value: cname.vercel-dns.com
```

**Step 3:** Go to your domain registrar (Namecheap, Cloudflare, etc.) → DNS Settings → Add those records

**Step 4:** Wait 5–60 minutes for DNS propagation → HTTPS is automatic (Vercel handles SSL certificates)

---

## 9. Production Best Practices

### Folder Structure

```
focus-dashboard/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← CI/CD pipeline
├── src/
│   ├── app.ts                  ← Main app (your file)
│   ├── types/
│   │   └── index.ts            ← Shared TypeScript interfaces
│   ├── utils/
│   │   ├── storage.ts          ← localStorage helpers
│   │   ├── api.ts              ← All fetch calls
│   │   └── dom.ts              ← DOM helper functions
│   └── components/
│       ├── taskManager.ts      ← Task logic
│       ├── weatherWidget.ts    ← Weather logic
│       └── quoteWidget.ts      ← Quote logic
├── dist/                       ← Compiled output (gitignored)
├── public/
│   └── favicon.ico             ← Site icon
├── index.html
├── style.css
├── tsconfig.json
├── package.json
├── .gitignore
├── .env.example                ← Template (safe to commit)
└── README.md
```

**`.env.example`** (commit this, NOT `.env`):
```bash
# Copy this file to .env and fill in your values
# Never commit the .env file itself!

VITE_WEATHER_API_KEY=get_from_openweathermap.org
VITE_NEWS_API_KEY=get_from_newsapi.org
```

---

### Security Basics

**1. Content Security Policy (add to `index.html`):**
```html
<meta http-equiv="Content-Security-Policy"
  content="default-src 'self';
           script-src 'self';
           style-src 'self' https://fonts.googleapis.com;
           font-src https://fonts.gstatic.com;
           connect-src 'self' https://api.open-meteo.com https://geocoding-api.open-meteo.com https://api.quotable.io;
           img-src 'self' data: https:;">
```

**2. Always escape user input** (your code already does this with `escapeHTML()`):
```typescript
// Your app already has this — keep it!
function escapeHTML(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
// Never do: element.innerHTML = userInput;  ← XSS vulnerability
// Always do: element.innerHTML = escapeHTML(userInput);  ← Safe
```

**3. Validate inputs:**
```typescript
const MAX_TASK_LENGTH = 120;

function validateTaskInput(text: string): { valid: boolean; error?: string } {
  if (text.trim().length === 0) return { valid: false, error: "Task cannot be empty" };
  if (text.length > MAX_TASK_LENGTH) return { valid: false, error: `Max ${MAX_TASK_LENGTH} characters` };
  return { valid: true };
}
```

---

### API Rate Limiting (Client-Side)

Protect against accidental or malicious API hammering:

```typescript
// Simple rate limiter for the weather fetch button
class RateLimiter {
  private lastCall: number = 0;
  private readonly cooldownMs: number;

  constructor(cooldownSeconds: number) {
    this.cooldownMs = cooldownSeconds * 1000;
  }

  // Returns true if the call is allowed
  canCall(): boolean {
    const now = Date.now();
    if (now - this.lastCall >= this.cooldownMs) {
      this.lastCall = now;
      return true;
    }
    return false;
  }

  getRemainingSeconds(): number {
    return Math.ceil((this.cooldownMs - (Date.now() - this.lastCall)) / 1000);
  }
}

const weatherLimiter = new RateLimiter(10); // 10-second cooldown

btnRefreshWeather.addEventListener("click", (): void => {
  if (!weatherLimiter.canCall()) {
    const remaining = weatherLimiter.getRemainingSeconds();
    showToast(`Please wait ${remaining}s before refreshing`);
    return;
  }
  fetchWeather(currentCity);
});
```

---

### Error Handling Patterns

**Retry with exponential backoff:**
```typescript
async function fetchWithRetry<T>(
  url: string,
  maxAttempts: number = 3
): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json() as T;
    } catch (error) {
      if (attempt === maxAttempts) throw error;

      // Wait 1s, then 2s, then 4s before retrying
      const delayMs = Math.pow(2, attempt - 1) * 1000;
      console.warn(`Attempt ${attempt} failed. Retrying in ${delayMs}ms...`);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
  throw new Error("All retry attempts failed");
}
```

---

### Logging

**In development:** Use the browser DevTools Console.

**In production:** Use a lightweight logging strategy:
```typescript
type LogLevel = "debug" | "info" | "warn" | "error";

const isDev: boolean = window.location.hostname === "localhost";

const logger = {
  debug: (msg: string, ...args: unknown[]) => {
    if (isDev) console.debug(`[DEBUG] ${msg}`, ...args);
  },
  info: (msg: string, ...args: unknown[]) => {
    console.info(`[INFO] ${msg}`, ...args);
  },
  warn: (msg: string, ...args: unknown[]) => {
    console.warn(`[WARN] ${msg}`, ...args);
  },
  error: (msg: string, ...args: unknown[]) => {
    console.error(`[ERROR] ${msg}`, ...args);
    // In production, send to an error tracking service like Sentry (free tier)
    // Sentry.captureException(args[0]);
  },
};

// Usage:
logger.info("Fetching weather for city", currentCity);
logger.error("Weather fetch failed", error);
```

**Free error tracking:** Add [Sentry](https://sentry.io) (free tier: 5,000 errors/month):
```html
<script src="https://browser.sentry-cdn.com/7.x.x/bundle.min.js"></script>
<script>
  Sentry.init({ dsn: "your-sentry-dsn-here" });
</script>
```

---

### Performance Optimization

**1. TypeScript output is already small** — your compiled `dist/app.js` is ~38KB. Add minification:

Update `package.json`:
```json
{
  "scripts": {
    "build": "tsc && npm run minify",
    "minify": "npx terser dist/app.js -o dist/app.min.js --compress --mangle",
    "watch": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.4.5",
    "terser": "^5.x"
  }
}
```

Update `index.html` to load the minified file in production:
```html
<script type="module" src="dist/app.min.js"></script>
```

**2. Font preloading** (already in your HTML):
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

**3. Cache API responses** to avoid redundant fetches:
```typescript
interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttlMs: number;
}

class SimpleCache {
  private store = new Map<string, CacheEntry<unknown>>();

  set<T>(key: string, data: T, ttlSeconds: number): void {
    this.store.set(key, { data, timestamp: Date.now(), ttlMs: ttlSeconds * 1000 });
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key) as CacheEntry<T> | undefined;
    if (!entry) return null;
    if (Date.now() - entry.timestamp > entry.ttlMs) {
      this.store.delete(key);
      return null;
    }
    return entry.data;
  }
}

const cache = new SimpleCache();

async function fetchWeather(city: string): Promise<void> {
  const cacheKey = `weather_${city.toLowerCase()}`;
  const cached = cache.get<WeatherData>(cacheKey);

  if (cached) {
    console.log("✅ Weather served from cache");
    displayWeather(cached);
    return;
  }

  // ...fetch from API...
  cache.set(cacheKey, processedWeather, 600); // Cache for 10 minutes
}
```

---

### Responsive UI

Your CSS already uses a responsive grid. Additional tips:

```css
/* Use clamp() for fluid typography — scales between min and max */
.app-title {
  font-size: clamp(1.2rem, 3vw, 1.8rem);
}

/* Prefer relative units */
.panel { padding: clamp(1rem, 3%, 1.5rem); }

/* Touch targets must be at least 44x44px on mobile */
.btn-add, .task-delete { min-width: 44px; min-height: 44px; }
```

---

## 10. Cost & Free Tier Limitations

### Reality Check Table

| Service | Free Limit | Will You Hit It? | What Happens |
|---|---|---|---|
| Vercel | 100GB bandwidth/mo | Only if viral | Site paused until next month |
| Netlify | 100GB bandwidth/mo | Only if viral | $55/month overage OR paused |
| GitHub Pages | 100GB/mo, 1GB storage | Very unlikely | Soft limits, usually fine |
| Render (backend) | 750 hrs/mo, 15min sleep | Yes — sleep is annoying | API is slow on first request |
| Supabase DB | 500MB, 2 free projects | Maybe eventually | Upgrade or export data |
| MongoDB Atlas | 512MB | Maybe eventually | Upgrade to M2 ($9/mo) |
| OpenWeatherMap | 1,000 calls/day | Only with many users | 401 errors until midnight |

### The "Sleep Mode" Problem on Render

When your backend is on Render's free tier:
- After 15 minutes of inactivity, the server shuts down
- The **first request** after sleep takes **20–30 seconds** to respond
- Solution: Add a loading state with a "waking up…" message

```typescript
// Frontend — show a helpful message on slow responses
const SLOW_THRESHOLD_MS = 5000;

async function fetchWithSlowWarning(url: string): Promise<Response> {
  const timer = setTimeout(() => {
    showToast("Server is waking up... this may take 20 seconds the first time.");
  }, SLOW_THRESHOLD_MS);

  const response = await fetch(url);
  clearTimeout(timer);
  return response;
}
```

**Workaround:** Use [cron-job.org](https://cron-job.org) (free) to ping your backend every 14 minutes — keeps it awake.

---

### Best Options by Situation

| Situation | Recommendation |
|---|---|
| Static site, no backend | Vercel (easiest) |
| Static site + want free subdomain | Vercel or Netlify |
| Need a backend API | Render (free, has sleep) |
| Need a database | Supabase (PostgreSQL, most generous free tier) |
| Everything in one place | Firebase (auth + db + hosting) |
| Maximum free tier, minimal hassle | Vercel (frontend) + Supabase (db) + Render (backend) |

---

## 11. Portfolio Quality Checklist

### GitHub Repository (Recruiters Look Here First)

- [ ] **README.md** is detailed and professional
  - Project description and purpose
  - Live demo link (prominently at the top)
  - Screenshot or GIF showing the app in action
  - Tech stack listed with badges
  - Setup instructions (copy-paste ready)
  - Feature list
  - Architecture diagram
- [ ] **Meaningful commit history** — not just "first commit" or "fix stuff"
  - Use conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`
  - Each commit does one thing
- [ ] **Issues & Project Board** — use GitHub Issues to track planned features
- [ ] **.gitignore** is properly configured (no `node_modules`, no `.env`)
- [ ] **No API keys in the code** — ever

### README Badge Examples

```markdown
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Status](https://img.shields.io/badge/Status-Live-brightgreen)
```

### What Makes This Project Stand Out for Internships

**1. Demonstrate TypeScript knowledge** — the fact that you wrote real TypeScript (not just JavaScript) puts you ahead of many candidates.

**2. Mention these specifically in your interview:**
- "I implemented strict TypeScript types with interfaces and enums to enforce data integrity"
- "I used event delegation instead of per-element listeners for performance"
- "I built a try/catch/finally pattern for async API calls with graceful error handling"
- "I persisted state to localStorage so the app works across sessions"

**3. Add a CONTRIBUTING.md** — shows you understand open-source collaboration:
```markdown
# Contributing
1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feat/my-feature`
5. Open a Pull Request
```

**4. Write a technical blog post** about what you built and what you learned. Post it on [dev.to](https://dev.to) (free). Recruiters Google your name.

**5. Add a live demo link** in the GitHub repo description field — it's the first thing people click.

---

### Features That Impress Junior Developer Reviewers

| Feature | Difficulty | Impact |
|---|---|---|
| TypeScript strict mode with interfaces | Low | High |
| Keyboard accessibility (tab navigation) | Low | High |
| Loading / error / empty states for all async ops | Low | High |
| Mobile responsive layout | Low | High |
| PWA (installable as an app) | Medium | Very High |
| Dark mode toggle | Medium | Medium |
| Drag-and-drop task reordering | Medium | High |
| Export tasks to CSV/JSON | Medium | Medium |
| User authentication (when full-stack) | High | Very High |

---

## 12. Common Mistakes to Avoid

### Deployment Mistakes

| Mistake | What Goes Wrong | Fix |
|---|---|---|
| Committing `node_modules/` | Repo is 50MB+, deploy fails | Add to `.gitignore` |
| Committing `.env` | API keys are public forever | Add to `.gitignore`, rotate keys |
| Not building before deploy | GitHub Pages serves `.ts` files | Always run `npm run build` first |
| Linking to `src/app.ts` in HTML | Browser can't run `.ts` files | Link to `dist/app.js` |
| Using `http://` in fetch calls | Mixed content blocked by browsers | Always use `https://` |

### TypeScript Mistakes

| Mistake | Example | Fix |
|---|---|---|
| Using `any` everywhere | `const data: any = response` | Define an interface |
| Ignoring null checks | `element.value` without null guard | Check `if (element)` first |
| Not handling API errors | No `catch` block | Always wrap `fetch` in try/catch |
| Type assertion without checking | `data as Task[]` on untrusted data | Validate the shape first |

### Architecture Mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Exposing API keys in frontend code | Keys get stolen, you get billed | Use a backend proxy |
| One massive 2000-line file | Impossible to maintain | Split into modules |
| No loading states in UI | App looks broken during fetch | Always show spinner |
| Mutating state directly | Bugs that are impossible to trace | Return new objects/arrays |

---

## 13. Master Deployment Checklist

### Before Your First Deploy

- [ ] `npm run build` succeeds with zero TypeScript errors
- [ ] `index.html` loads correctly in browser (open file directly)
- [ ] Weather widget loads data
- [ ] Quote widget loads data
- [ ] Tasks persist after page reload (check Application tab in DevTools)
- [ ] App looks correct on mobile (DevTools → Toggle device toolbar)
- [ ] No API keys are hardcoded in source files
- [ ] `.gitignore` includes `node_modules/`, `dist/`, `.env`
- [ ] All files are committed and pushed to GitHub

### During Deploy (Vercel)

- [ ] Repository selected correctly
- [ ] Build command set to `npm run build`
- [ ] Environment variables added (if any)
- [ ] Deploy triggered

### After Deploy

- [ ] Live URL opens correctly
- [ ] All features work on the live site
- [ ] HTTPS is enabled (padlock icon in browser)
- [ ] Test on your phone
- [ ] Add live URL to your GitHub repo description
- [ ] Add live URL to your LinkedIn / portfolio

### Ongoing (Every Week)

- [ ] Dependencies updated: `npm update`
- [ ] Check for TypeScript errors: `npx tsc --noEmit`
- [ ] Review any error logs in Vercel/Netlify dashboard
- [ ] Push at least one meaningful commit (keeps contribution graph active)

---

## Quick Reference Commands

```bash
# Build the project
npm run build

# Check TypeScript without building
npx tsc --noEmit

# Start watching for changes
npm run watch

# Check for outdated packages
npm outdated

# Update all packages
npm update

# Install a new package (dev dependency)
npm install --save-dev package-name

# Git: Stage, commit, and push
git add .
git commit -m "feat: add description of what you did"
git push origin main
```

---

## Recommended Learning Path

```
Month 1–2:  Master your current project
            → Add PWA support (offline mode)
            → Add drag-and-drop sorting
            → Make it fully keyboard accessible

Month 3–4:  Learn React
            → Rebuild the dashboard in React
            → Same features, new tech
            → Deploy on Vercel

Month 5–6:  Add a backend
            → Node.js + Express API
            → Move localStorage → PostgreSQL on Supabase
            → Add user authentication with JWT

Month 7–9:  Polish and job hunt
            → Write blog posts about what you built
            → Contribute to an open-source project
            → Apply for junior/internship positions
```

---

*Built with focus. Deployed with confidence. Learned with intent.*

> **Your live URL will be:** `https://focus-dashboard-[your-github-username].vercel.app`  
> Put it on your résumé. You built something real.
