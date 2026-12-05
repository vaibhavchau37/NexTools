# NexTools — Real-Time AI Tools Directory

**NexTools** is a full-stack, real-time AI tools directory featuring task-first discovery, structured category indexing, live community reviews, and an interactive AI ecosystem map, powered by **Supabase Realtime** and an **automated daily market sync** via GitHub Actions.

---

## Features

### Discovery & UI
- **Free Mode Top Bar & Collapsible Left Sidebar**: Toggle **Free mode** to filter out paid-only tools, switch **EN / FR** languages, toggle **Dark / Light** mode, or press `⌘K` / `Ctrl+K` for the instant Command Palette.
- **Spotlight Hero & Task Search**: Search by natural-language task, tool name, `#tag`, or pricing tier, with quick-action pills (*Generate images*, *Generate videos*, *Mini Tools*).
- **4 Directory View Modes**:
  - **Feed** — dense scannable rows with release dates, upvotes, task pills, tags, and bookmark counts.
  - **Cards** — responsive grid cards.
  - **Timeline** — chronological release timeline grouped by year (`2025–2026`, `2024`, `2023`, `2022 & Earlier`).
  - **Categories (Ultimate List)** — multi-column category blocks for scanning 135+ tools at a glance.
- **Full Tool Explore Pages**: Clicking any tool opens a dedicated detail page with breadcrumbs, **Pros & Cons**, **Release & Indexing Timeline**, **Best Alternatives**, and **Live Community Reviews** (1–5 stars).
- **Side-by-Side Tool Comparator**: Compare up to 3 AI tools across pricing, rating, votes, and tags.
- **Additional Dedicated Sections**:
  - **Free AI** (100% Free & Open-Source tools)
  - **Agents & GPTs** (Autonomous agents & multi-agent frameworks)
  - **AI Ecosystem Map** (Visual sector breakdown with Free/Open-Source ratios)
  - **Top 100 Leaderboard**
  - **LLM Ranking Matrix, AI News & RIP AI Archive**
  - **Curated AI Workflow Stacks & Prompt Vault**
- **Admin Approval Panel**: Protected by `VITE_ADMIN_PIN` to approve/reject pending tool submissions and toggle verification badges in real time.

---

## End-to-End Architecture

```mermaid
flowchart LR
    subgraph Sources["Daily AI Market Sources (06:00 UTC)"]
        GH["GitHub Trending AI Repos"]
        HF["Hugging Face Trending Spaces"]
        OR["OpenRouter Latest Models"]
        HN["Hacker News AI Stories"]
    end

    subgraph Automation["GitHub Actions Cron"]
        GHA[".github/workflows/daily-ai-sync.yml<br/>(Node.js 22)"]
        SCRIPT["scripts/auto-update.mjs"]
        GHA --> SCRIPT
    end

    subgraph Supabase["Supabase Backend"]
        DB[("PostgreSQL<br/>tools · ai_news · tool_reviews")]
        RPC["RPC Functions<br/>increment_tool_vote · increment_tool_view"]
        RT["Supabase Realtime<br/>(WebSockets)"]
        DB --> RT
    end

    subgraph Frontend["React + Vite Client"]
        UI["NexTools Web App<br/>(Feed · Timeline · Map · Detail · Admin)"]
        FALLBACK["Local Fallback<br/>(src/data/tools.js + localStorage)"]
    end

    Sources --> SCRIPT
    SCRIPT -->|"Upsert via Service Role Key"| DB
    RT -->|"Live INSERT / UPDATE / DELETE"| UI
    UI <-->|"Read / Submit / Review / Upvote"| DB
    UI <-->|"Atomic Counters"| RPC
    FALLBACK -.->|"Used if .env is unset"| UI
```

---

## Project Structure

```text
├── .github/workflows/
│   └── daily-ai-sync.yml       # Scheduled daily cron (06:00 UTC, Node.js 22)
├── scripts/
│   └── auto-update.mjs         # Fetches GitHub, Hugging Face, OpenRouter & HN data
├── supabase/
│   ├── schema.sql              # Tables (tools, ai_news, tool_reviews), RLS, RPCs & Realtime
│   └── seed.mjs                # Seeds initial 125 curated AI tools & news
├── src/
│   ├── components/
│   │   ├── AdminModal.jsx      # PIN-protected pending tool approval & verification
│   │   ├── AiMapView.jsx       # Visual AI Ecosystem Map across all sectors
│   │   ├── CommandPalette.jsx  # ⌘K / Ctrl+K quick search modal
│   │   ├── CompareModal.jsx    # Side-by-side 3-tool comparison matrix
│   │   ├── Footer.jsx          # Newsletter signup & category links
│   │   ├── ResourcesView.jsx   # LLM Ranking Matrix, AI News & RIP AI archive
│   │   ├── Sidebar.jsx         # Collapsible left navigation rail
│   │   ├── StacksAndPrompts.jsx# Curated AI workflow stacks & copyable Prompt Vault
│   │   ├── SubmitToolModal.jsx # Public tool submission form (enters as pending)
│   │   ├── TaaftRow.jsx        # Dense feed row component
│   │   ├── ToolCard.jsx        # Grid/list tool card component
│   │   ├── ToolDetailPage.jsx  # Full tool explore page (Pros/Cons, Reviews, Alternatives)
│   │   ├── ToolLogo.jsx        # Logo renderer with colored monogram fallback
│   │   ├── TopBar.jsx          # Free mode toggle, EN/FR switcher, Saved & Karma stats
│   │   └── TopLeaderboard.jsx  # Top 100 community-ranked leaderboard
│   ├── context/
│   │   └── AppContext.jsx      # Theme (Dark/Light) & Saved Favorites state
│   ├── data/
│   │   ├── curated.js          # AI Stacks, Prompt Vault, LLM Rankings, News & RIP AI
│   │   ├── extraTools.js       # Extended catalog (IDs 61–125)
│   │   └── tools.js            # Core catalog & categories
│   ├── lib/
│   │   └── supabase.js         # Supabase client & DB-to-UI mapper
│   ├── App.jsx                 # Main application state & Realtime subscriptions
│   ├── index.css               # Design system (Dark slate, Free mode green, Light mode)
│   └── main.jsx                # React entry point
├── .env.example                # Environment variable template
├── package.json
└── vite.config.js
```

---

## Database Schema (Supabase PostgreSQL)

Defined in [`supabase/schema.sql`](supabase/schema.sql):

| Table / Function | Purpose |
| :--- | :--- |
| `public.tools` | Stores all AI tools, categories, pricing, tags, `votes`, `views`, `verified`, `featured`, `is_new`, and moderation `status` (`approved`, `pending`, `rejected`). |
| `public.ai_news` | Stores ecosystem news and newly released OpenRouter model announcements. |
| `public.tool_reviews` | Stores community star ratings (`1–5`) and written reviews per tool. |
| `increment_tool_vote(tool_id, delta)` | Atomic PostgreSQL RPC to increment/decrement tool upvotes safely. |
| `increment_tool_view(tool_id)` | Atomic PostgreSQL RPC to track tool explore page views. |

All three tables are added to `supabase_realtime` for instant WebSocket updates across connected browsers.

---

## Local Setup

### 1. Clone & Install
```bash
git clone https://github.com/vaibhavchau37/NexTools.git
cd NexTools
npm install
```

### 2. Configure Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   VITE_ADMIN_PIN=your-secret-admin-pin

   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key
   ```

### 3. Seed & Run
```bash
# Seed initial 125 tools & news
node --env-file=.env supabase/seed.mjs

# (Optional) Pull today's live market tools & news immediately
npm run sync

# Start local dev server
npm run dev
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, Lucide Icons, Custom CSS Design System |
| **Database & Realtime** | Supabase (PostgreSQL, Row Level Security, RPC Functions, WebSockets) |
| **Automation** | GitHub Actions (Daily Cron), Node.js 22 |
| **Market Data Feeds** | GitHub Search API, Hugging Face Spaces API, OpenRouter Models API, Hacker News Algolia API |

---

## Automated Daily Market Sync (GitHub Actions)

The workflow [`.github/workflows/daily-ai-sync.yml`](.github/workflows/daily-ai-sync.yml) runs automatically every day at **06:00 UTC** using **Node.js 22**.

To enable it in your GitHub repository:
1. Go to **Settings → Secrets and variables → Actions → New repository secret**.
2. Add:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. You can also trigger a sync manually anytime via **Actions → Daily AI Tools & News Sync → Run workflow**.

---

## Environment Variables

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Client | Your Supabase Project URL (`https://<id>.supabase.co`). |
| `VITE_SUPABASE_ANON_KEY` | Client | Public publishable/anon key (safe for browser use with RLS). |
| `VITE_ADMIN_PIN` | Client | PIN to unlock the in-app Admin Approval Panel. |
| `SUPABASE_URL` | Server / CI | Project URL used by `seed.mjs` and `auto-update.mjs`. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server / CI | Secret admin key for automated syncs (never expose to browser). |
| `AUTO_APPROVE` | Server / CI | Optional (`true` by default). Set `false` to hold auto-fetched tools as `pending`. |

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Previews the production build locally. |
| `npm run sync` | Runs `scripts/auto-update.mjs` immediately using `.env`. |

---

## Security & Moderation

- **Moderation Queue**: Public tool submissions via the **Launch** modal default to `status: 'pending'` and remain hidden from the public directory until approved in the **Admin Approval Panel** (Shield icon).
- **Secrets Isolation**: `.env` is excluded via `.gitignore`, and the `SUPABASE_SERVICE_ROLE_KEY` is used only in local scripts and GitHub Actions Secrets.

---

## Deployment

Build the production bundle and deploy to **Vercel** or **Netlify**:
```bash
npm run build
```
Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_ADMIN_PIN` in your hosting provider's environment variables.
