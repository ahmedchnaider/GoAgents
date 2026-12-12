![Go Agents: a full call center in one voice agent](docs/banner.jpg)

# Go Agents

**Go Agents** lets businesses build their own AI voice and chat agents from ready-made templates: agents that answer calls, qualify and call new leads, reply on Instagram, WhatsApp and Discord, and book meetings around the clock.

> **The live product now runs on Whop: [go-agents.whop.site](https://go-agents.whop.site).**
> I moved Go Agents to Whop hosting for more reliable payment handling: checkout, recurring subscriptions with a free trial, and demo-call booking all run on Whop's payment infrastructure instead of a self-managed Stripe integration.
>
> This repository is the original Go Agents web app (2025): the marketing site, interactive agent demos, signup flow and the Classroom.

Built by **Ahmed Gacem** · [github.com/ahmedchnaider](https://github.com/ahmedchnaider)

**Stack:** React 18 · TypeScript (TSX) · React Router 6 · Emotion · Create React App · deployed on Vercel, with a Node.js / Express API on Render

## What's in the app

| Route | What it does |
|---|---|
| `/` | Landing page: agent templates per business type (community, dropshipping, theme pages, influencers), a **live AI voice demo** that calls your phone, omnichannel and integrations sections, interactive pricing calculator with extra-credit slider, success stories, newsletter signup |
| `/capabilities/omni-chat`, `/capabilities/phone-calls`, `/capabilities/tools` | Feature pages generated from one data-driven template (`src/data/capabilityData.js`) |
| `/signup` | Account creation form (validation, error handling) posting to the API, then sending the customer to the dashboard |
| `/classroom`, `/classroom/:moduleId/:slug` | Learning hub with modules and expandable lessons on building and selling AI agents |
| `/terms-and-policy` | Terms of service and privacy policy |

## How it talks to the backend

```mermaid
flowchart LR
  V[Visitor] --> W[React app<br/>Vercel]
  W -- /api/signup --> A[Express API<br/>Render]
  W -- /api/tixiea/call<br/>/api/tixiea/save-lead --> A
  A --> P[Voice agent platform<br/>live demo calls]
  W -. pricing / checkout .-> H[Whop<br/>go-agents.whop.site]
```

All URLs come from environment variables in `src/api/config.js`:

| Variable | Purpose |
|---|---|
| `REACT_APP_API_URL` | Go Agents API (signup, demo calls, lead capture) |
| `REACT_APP_WHOP_URL` | Live product on Whop, used for pricing and help links |
| `REACT_APP_DASHBOARD_URL` | Where customers land after signup (defaults to the Whop URL) |

## Run it locally

```bash
git clone https://github.com/ahmedchnaider/GoAgents.git
cd GoAgents
cp .env.example .env
npm install
npm start          # http://localhost:3000
npm run build      # production build in /build
```

## Project structure

```
src/
├── api/config.js                 API, Whop and dashboard URLs from env
├── components/
│   ├── Home.tsx                  Landing page and live demos
│   ├── Signup.tsx                Signup flow
│   ├── Classroom.tsx             Course overview
│   ├── ClassroomModule.tsx       Module and lesson view
│   ├── TermsAndPolicy.tsx
│   └── capabilities/             Data-driven feature pages
└── data/capabilityData.js        Content for the capability pages
```

## Code quality

- Production build passes with **zero ESLint warnings**.
- No secrets in the repository: only public URLs, read from environment variables.
- Removed unused Stripe, Axios and template dependencies, legacy static pages and stylesheets, and dead code.
