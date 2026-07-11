<h1 align="center">APEX AI — Autonomous Investment Research Agent</h1>

<p align="center">
  <strong>AI-powered quantitative investment research terminal — built for the InsideIIM × Altuni AI Labs AI Engineer Internship Assignment</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" />
  <img src="https://img.shields.io/badge/LLM-Groq%20%2B%20LLaMA%203-orange" />
  <img src="https://img.shields.io/badge/UI-Framer%20Motion%20%2B%20Tailwind-blue" />
  <img src="https://img.shields.io/badge/Streaming-Server%20Sent%20Events-green" />
</p>

---

## Overview — What the Project Does

**APEX AI** is a sovereign autonomous investment research agent. You give it any company name — it returns a full-depth investment report in seconds.

It acts like a world-class quant analyst. For any input company, it:
- Fetches and synthesizes financial data (revenue, margins, debt)
- Analyzes competitor landscape and market positioning
- Assesses risk factors and opportunities
- Performs SWOT analysis
- Reads news sentiment
- Then — after all analysis — delivers a clear **INVEST** ✅ or **PASS** ❌ recommendation with confidence score and investment thesis

The entire process **streams live** to the user, step-by-step, via Server-Sent Events — making the experience feel like watching a real analyst work in real time.

---

## How to Run — Installation & Setup

### Prerequisites
- Node.js `18.x` or later
- `npm` (comes with Node.js)
- A free **Groq API Key** → [Get one here](https://console.groq.com)

### Installation Steps

```bash
# 1. Clone or extract the repository
cd aura-ai

# 2. Install all dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Edit .env.local — add your Groq API key
# GROQ_API_KEY=gsk_your_actual_key_here

# 5. Start the development server
npm run dev

# 6. Open in your browser
# → http://localhost:3000
```

### Production Build
```bash
npm run build
npm start
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | ✅ Yes | Groq API key for LLM inference |
| `GEMINI_API_KEY` | ❌ Optional | Google Gemini as a fallback provider |
| `NEXT_PUBLIC_AI_PROVIDER` | ✅ Yes | Set to `groq` (or `gemini`, `mock`) |
| `NEXT_PUBLIC_APP_NAME` | ❌ Optional | Display name (default: APEX AI) |

> ⚠️ **Never commit `.env.local`** — it is git-ignored by default.

---

## How it Works — Architecture & Workflow

```
User enters company name
        │
        ▼
Dashboard (React + Next.js)
        │   SSE Connection Opens
        ▼
/api/analyze Route Handler
        │
        ├── 1. Fetch Financial Profile (mocked data layer)
        ├── 2. Fetch Competitor Data
        ├── 3. Fetch News & Sentiment
        ├── 4. Build Rich Context Payload
        ├── 5. Send to Groq LLM (llama-3.1-8b-instant)
        │         └── Fallback: llama-3.3-70b-versatile
        └── 6. Stream structured JSON back via SSE
                  │
                  ▼
          React Frontend parses chunks → builds live Analysis Report UI
```

### Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **AI / LLM** | Groq API (LLaMA 3.1 / 3.3) |
| **Streaming** | Server-Sent Events (SSE) |
| **UI** | Tailwind CSS + Framer Motion |
| **Fonts** | Inter + Outfit (Google Fonts) |
| **Icons** | Lucide React |
| **Charts** | Custom glass-morphism data cards |
| **State** | React Context + sessionStorage |

---

## Key Decisions & Trade-offs

### 1. Groq for Ultra-Fast Inference
**Choice**: Groq's `llama-3.1-8b-instant` as primary, `llama-3.3-70b-versatile` as fallback.  
**Why**: Groq hardware delivers sub-500ms first-token latency — making the real-time streaming experience feel genuinely snappy. A 70b model would produce higher-quality reasoning but would introduce 3–5 second delays.  
**Trade-off**: Slightly less nuanced reasoning vs. perception of speed and responsiveness.

### 2. SSE over WebSockets
**Choice**: Server-Sent Events for streaming.  
**Why**: SSE is the perfect primitive here — unidirectional (server → client), works natively over HTTP, stateless, and trivially compatible with Next.js Route Handlers. WebSockets would require a persistent server process which complicates serverless deployment.  
**Trade-off**: SSE is one-way only — cannot send mid-analysis user inputs.

### 3. Dynamic Mock Financial Data Layer
**Choice**: Built an internal financial data provider that generates realistic, hash-seeded financial data.  
**Why**: Real financial APIs (Bloomberg, FactSet, Polygon) are expensive ($50–$500/month). The mock layer generates plausible P/E ratios, revenue growth, and margins for any company using deterministic hashing, so the same company always produces the same consistent data within a session.  
**Trade-off**: Not real market data — but the AI analysis on top of it is structurally sound and demonstrates the agent's reasoning capability clearly.

### 4. No Backend Database
**Choice**: Session history and bookmarks in `sessionStorage` + React Context.  
**Why**: Keeps the project zero-infrastructure — no database setup required. Anyone can run it locally with just `npm install` and an API key.  
**Trade-off**: Data resets on browser close. A real product would use Prisma + Postgres.

### 5. Streaming UI over One-Shot Response
**Choice**: Show each analysis step live as the agent works.  
**Why**: An LLM call can take 4–8 seconds. Showing "Collecting Financial Data → Analyzing Competitors → Running Risk Assessment" live transforms this dead time into an engaging experience that communicates the agent's cognitive process.

---

## Example Runs

### Apple Inc. (AAPL)
```
Verdict: ✅ INVEST  |  Confidence: 88%
─────────────────────────────────────────
The agent identified Apple's exceptional services revenue growth (27% YoY)
as a structural moat, noting declining hardware dependency. Strong FCF
generation and ecosystem lock-in rated as top strengths. Key risk flagged:
China revenue concentration (~18% of total revenue). Recommendation:
long-term hold with strong conviction on services trajectory.
```

### Tesla (TSLA)
```
Verdict: ⚠️ PASS (Hold)  |  Confidence: 54%
─────────────────────────────────────────
The agent identified EV margin compression as the primary short-term risk,
with automotive gross margin declining from 26% to 18%. Bull case built on
Full Self-Driving monetization and Optimus robot potential. Agent recommended
monitoring Q3 delivery numbers before establishing position.
```

### Reliance Industries
```
Verdict: ✅ INVEST  |  Confidence: 73%
─────────────────────────────────────────
Jio's digital subscriber growth and Retail expansion providing revenue
diversification from legacy O2C segment. Strong domestic moat in telecom
with 450M+ subscribers. Recommended for long-term India growth exposure.
```

---

## Future Improvements

1. **Live Financial API Integration** — Replace the mock data layer with Yahoo Finance or Polygon.io APIs for real-time EPS, P/E, and balance sheet data.

2. **Persistent User Accounts** — Implement NextAuth.js with Prisma/PostgreSQL to save report history, track portfolio, and sync bookmarks across devices.

3. **RAG over SEC Filings** — Build a vector database (Pinecone/Weaviate) to ingest 10-K and 10-Q filings, so the agent can cite specific regulatory documents in its thesis.

4. **PDF Report Export** — Allow one-click export of the agent's analysis as a branded PDF investment prospectus.

5. **Multi-Company Comparison** — Deep side-by-side quantitative comparison of 2–5 companies with radar charts and relative scoring.

6. **Portfolio Simulation** — Let users build a hypothetical portfolio from agent recommendations and track simulated performance.

---

## AI Usage During Development

This project was built entirely in collaboration with **Google DeepMind's Antigravity AI agent** (Gemini-powered), which served as the primary development partner throughout the full build cycle.

### How AI was used:
- **Architecture design**: The SSE streaming approach, multi-provider LLM fallback system, and mock financial data layer were all designed through iterative AI dialogue
- **Code generation**: All React components, TypeScript types, API routes, and Tailwind CSS styling were generated and refined through AI pair programming
- **Debugging**: TypeScript type errors, Next.js build errors, and runtime issues were diagnosed and resolved collaboratively
- **UI/UX decisions**: Color palette, animation parameters (Framer Motion spring configs), glassmorphism CSS — all refined through AI feedback loops
- **Git workflow**: The entire commit history, including identifying and removing API key leaks from git history, was managed with AI assistance

### LLM Transcript
The complete session transcript (LLM Chat Logs) capturing every step of the build conversation is available upon request. The conversation log includes over 800 steps of iterative development, debugging, and refinement — demonstrating the full thought process behind architectural decisions.

---

## Project Structure

```
aura-ai/
├── src/
│   ├── app/
│   │   ├── api/analyze/route.ts      # SSE streaming API endpoint
│   │   ├── dashboard/                 # Dashboard pages
│   │   │   ├── page.tsx              # Main research console
│   │   │   ├── history/              # Analysis history
│   │   │   ├── bookmarks/            # Saved companies
│   │   │   ├── compare/              # Company comparison
│   │   │   └── settings/             # User settings
│   │   ├── analysis/[company]/       # Per-company report page
│   │   ├── layout.tsx                # Root layout + fonts
│   │   ├── page.tsx                  # Landing page
│   │   └── globals.css               # Design system + Tailwind
│   ├── components/
│   │   ├── landing/                  # Hero, Navbar, Footer, Features
│   │   ├── dashboard/                # SearchBox, Sidebar
│   │   ├── analysis/                 # Report sections (SWOT, Financial, etc.)
│   │   └── shared/                   # AIChat, CommandPalette, AnimatedBg
│   ├── hooks/
│   │   └── use-analysis.ts           # SSE stream consumer hook
│   └── lib/
│       ├── ai-service.ts             # Provider routing + prompt engineering
│       ├── data-fetchers.ts          # Financial data abstraction layer
│       ├── types.ts                  # Shared TypeScript interfaces
│       └── providers/
│           ├── groq-provider.ts      # Groq API integration
│           ├── gemini-provider.ts    # Gemini API integration
│           └── mock-provider.ts      # Deterministic mock data
├── public/                           # Static assets
├── .env.example                      # Environment variable template
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── package.json                      # Dependencies and scripts
```

---

## License

This project was built as an assignment submission for the **InsideIIM × Altuni AI Labs AI Product Development Engineer (Intern)** position.
