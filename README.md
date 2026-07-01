# ExploreX AI

AI-powered travel and local discovery platform. Discover places, get personalized recommendations, and plan your next adventure.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 15, React, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion |
| **Backend** | Node.js, Express, PostgreSQL, Prisma ORM, Redis |
| **Auth** | Clerk |
| **Maps** | Google Maps API |
| **AI** | OpenAI API |
| **Deployment** | Docker, Docker Compose |

## Project Structure

```
explorex-ai/
├── apps/
│   ├── web/                 # Next.js 15 frontend
│   └── api/                 # Express REST API
│       └── src/
│           ├── config/      # Environment, DB, Redis
│           ├── controllers/ # Request handlers
│           ├── middleware/  # Auth, errors, validation
│           ├── routes/      # Route definitions
│           ├── services/    # Business logic
│           ├── repositories/# Data access layer
│           ├── types/       # API-specific types
│           └── utils/       # Helpers
├── packages/
│   └── shared/              # Shared TypeScript types
├── docker/                  # Dockerfiles
├── .github/workflows/       # CI/CD
└── docker-compose.yml       # Local infrastructure
```

## Prerequisites

- Node.js 20+
- npm 10+
- Docker & Docker Compose (for PostgreSQL, Redis, and production builds)

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd explorex-ai
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
# Fill in your API keys (Clerk, OpenAI, Google Maps)
```

### 3. Start infrastructure

```bash
npm run docker:up
# Starts PostgreSQL and Redis
```

### 4. Database setup

```bash
npm run db:generate
npm run db:migrate
```

### 5. Run development servers

```bash
npm run dev
# Frontend: http://localhost:3000
# API:       http://localhost:4000
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend + API concurrently |
| `npm run dev:web` | Start Next.js frontend only |
| `npm run dev:api` | Start Express API only |
| `npm run build` | Build all workspaces |
| `npm run lint` | Lint all workspaces |
| `npm run docker:up` | Start PostgreSQL & Redis |
| `npm run docker:down` | Stop containers |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Health check (DB + Redis status) |

## License

Private — All rights reserved.
