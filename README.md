# Tether — ADHD Productivity App

A calming, ocean-themed productivity app built for ADHD brains. Combines Brain Dump & Prioritize, Time Blocking, Pomodoro Focus Sessions, Task Breakdown, and a Points & Rewards system.

---

## Prerequisites

Before you begin, make sure you have these installed:

1. **Node.js** (v18 or later) — https://nodejs.org
2. **VS Code** — https://code.visualstudio.com
3. **Git** (optional) — https://git-scm.com

To verify Node is installed, open a terminal and run:

```
node --version
npm --version
```

You should see version numbers for both.

---

## Setup Instructions

### 1. Extract the project

Unzip `tether-refactored.zip` to wherever you keep your projects. You should see a `tether/` folder.

### 2. Open in VS Code

Open VS Code, then:
- **File → Open Folder** (or `Ctrl+K Ctrl+O` / `Cmd+K Cmd+O` on Mac)
- Navigate to the `tether` folder and click **Open**

### 3. Install recommended VS Code extensions

When the project opens, VS Code may prompt you to install recommended extensions. If not, install these manually from the Extensions sidebar (`Ctrl+Shift+X`):

- **ESLint** — `dbaeumer.vscode-eslint`
- **Prettier** — `esbenp.prettier-vscode`
- **TypeScript + JavaScript** (built-in, should be enabled)

### 4. Open the integrated terminal

Use `` Ctrl+` `` (backtick) or **Terminal → New Terminal** from the menu bar.

Make sure the terminal is in the `tether` directory. You should see something like:

```
~/projects/tether $
```

### 5. Install dependencies

```bash
npm install
```

This downloads React, Vite, Lucide icons, TypeScript, and everything else listed in `package.json`. You'll see a `node_modules/` folder appear.

### 6. Start the development server

```bash
npm run dev
```

You'll see output like:

```
  VITE v6.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

### 7. Open the app

`Ctrl+click` (or `Cmd+click`) the URL in the terminal, or open your browser and go to:

```
http://localhost:5173
```

You should see the Tether app running with the ocean-blue theme.

### 8. Start editing

Any changes you save to files in `src/` will instantly hot-reload in the browser — no need to refresh.

---

## Project Structure

```
tether/
├── index.html                 ← HTML shell (loads Google Identity Services)
├── package.json               ← Dependencies and scripts
├── tsconfig.json              ← TypeScript configuration
├── vite.config.ts             ← Vite bundler config
├── .env.example               ← Template for Google API credentials
└── src/
    ├── main.tsx               ← React mount point
    ├── App.tsx                ← App shell: hooks wiring, tab routing, header/footer
    ├── vite-env.d.ts          ← Vite environment type declarations
    ├── types.ts               ← Shared TypeScript interfaces (incl. CalendarEvent)
    ├── constants.ts           ← Categories, priorities, default rewards, timings
    ├── utils.ts               ← uid() and fmtTime() helpers
    ├── styles.ts              ← All CSS (incl. Google Calendar styles)
    ├── hooks/
    │   ├── useTasks.ts        ← Task CRUD, subtasks, complete/undo
    │   ├── usePomodoro.ts     ← Timer logic, phase cycling, progress
    │   ├── useRewards.ts      ← Claim, edit, delete, add custom rewards
    │   └── useGoogleCalendar.ts ← OAuth sign-in, fetch today's events
    └── components/
        ├── Icons.tsx          ← TetherLogo, RewardIcon, PriorityIcon
        ├── TaskCard.tsx       ← Reusable task card with all interactions
        ├── Dashboard.tsx      ← Home tab: welcome, quick add, stats, task lists
        ├── BrainDump.tsx      ← Brain dump tab: dump items, 1/3/5 prioritize
        ├── Schedule.tsx       ← Schedule tab: time grid, GCal events, block form
        ├── Focus.tsx          ← Focus tab: pomodoro ring, step breakdown, complete
        └── Rewards.tsx        ← Rewards tab: points, claim/edit/delete, add custom
```

---

## Common Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

---

## Where to Find Things

| Want to change... | Look in... |
|-------------------|-----------|
| Colors, fonts, spacing | `src/styles.ts` — CSS variables at the top |
| Category names/colors | `src/constants.ts` — `CATEGORIES` object |
| Priority points | `src/constants.ts` — `PRI` object |
| Pomodoro durations | `src/constants.ts` — `POMO_WORK`, etc. |
| Default rewards | `src/constants.ts` — `DEFAULT_REWARDS` array |
| Task logic | `src/hooks/useTasks.ts` |
| Timer logic | `src/hooks/usePomodoro.ts` |
| How a specific tab looks | `src/components/<TabName>.tsx` |
| Google Calendar sync | `src/hooks/useGoogleCalendar.ts` |
| The logo | `src/components/Icons.tsx` — `TetherLogo` |
| App layout / tab bar | `src/App.tsx` |

---

## Building for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized static files you can deploy to any hosting service (Vercel, Netlify, Cloudflare Pages, etc.).

---

## Google Calendar Integration

The Schedule tab can sync your Google Calendar events for the day. Events appear side-by-side with your Tether time blocks so you can plan around meetings and commitments.

**The app works fully without this** — the calendar integration is optional. If you skip these steps, the "Connect Google Calendar" button simply won't appear.

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **Select a project** → **New Project**
3. Name it something like `Tether App` and click **Create**

### Step 2: Enable the Calendar API

1. In the left sidebar, go to **APIs & Services → Library**
2. Search for **Google Calendar API**
3. Click it and press **Enable**

### Step 3: Configure the OAuth Consent Screen

1. Go to **APIs & Services → OAuth consent screen**
2. Select **External** (unless you have a Google Workspace org) and click **Create**
3. Fill in the required fields:
   - **App name**: `Tether`
   - **User support email**: your email
   - **Developer contact**: your email
4. Click **Save and Continue**
5. On the **Scopes** page, click **Add or Remove Scopes** and add:
   - `https://www.googleapis.com/auth/calendar.readonly`
6. Click **Save and Continue** through the remaining steps
7. Under **Test users**, add your own Gmail address (while in testing mode, only listed users can sign in)

### Step 4: Create OAuth Credentials

1. Go to **APIs & Services → Credentials**
2. Click **Create Credentials → OAuth client ID**
3. Select **Web application**
4. Under **Authorized JavaScript origins**, add:
   - `http://localhost:5173` (for development)
   - Your production URL later (e.g. `https://tether.yourdomain.com`)
5. Click **Create**
6. Copy the **Client ID** (it looks like `123456789-abc.apps.googleusercontent.com`)

### Step 5: Add Your Client ID

1. In the `tether` project folder, copy the example env file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and paste your Client ID:
   ```
   VITE_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
   ```
3. Restart the dev server (`Ctrl+C` then `npm run dev`)

### Step 6: Test It

1. Go to the **Schedule** tab
2. You should see a **"Connect Google Calendar"** button
3. Click it — a Google sign-in popup will appear
4. Sign in and grant calendar read access
5. Your day's events should populate on the right side of the time grid

### Notes

- Events are **read-only** — Tether can see but not modify your calendar
- The token is stored in memory only (not persisted) — you'll need to reconnect each session
- All-day events appear in a banner above the grid
- When connected, the grid splits into two columns: Tether blocks (left) and Google Calendar events (right)
- Click **Refresh** to re-fetch if you've added events since connecting

---

## Future: Mobile App

This project is structured to convert into a mobile app. The most straightforward paths:

- **Capacitor** — Wraps your Vite build as a native iOS/Android app. Run `npm install @capacitor/core @capacitor/cli` and follow the Capacitor docs.
- **React Native (Expo)** — For a truly native feel, the component logic and hooks can be reused while swapping JSX for React Native components.

The mobile-first layout (480px max-width, safe-area-aware tab bar) means it already works well on phone browsers as a PWA too.
