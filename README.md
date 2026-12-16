# UnitedFC

Foundational Next.js (App Router), React, TypeScript, Redis, and PostgreSQL workspace for the **UnitedFC** website.

All future development must adhere to the guidelines documented in [`PROJECT_RULES.md`](./PROJECT_RULES.md).

---

## Technology Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + centralized CSS custom properties
- **Validation:** Zod
- **Data Infrastructure:** Redis (`redis` Node.js client) & PostgreSQL (`pg`)
- **Containers:** Docker & Docker Compose
- **Code Quality:** ESLint & Prettier

---

## Folder Structure

```text
.
├── docker/
│   └── redis/
│       └── redis.conf         # Redis persistence & network configuration
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── health/
│   │   │       └── route.ts   # Service health check (Redis & PostgreSQL)
│   │   ├── contact/
│   │   │   └── page.tsx       # Contact Us page scaffold
│   │   ├── divup/
│   │   │   └── page.tsx       # DIVUP page scaffold
│   │   ├── founding-team/
│   │   │   └── page.tsx       # Founding Team page scaffold
│   │   ├── squad/
│   │   │   └── page.tsx       # Squad page scaffold
│   │   ├── story/
│   │   │   └── page.tsx       # Story & Journey page scaffold
│   │   ├── globals.css        # Approved CSS variables & Tailwind theme
│   │   ├── layout.tsx         # Root layout, Google Fonts, Navbar & Footer
│   │   └── page.tsx           # Home page scaffold
│   ├── components/
│   │   └── layout/
│   │       ├── Footer.tsx     # Shared site footer
│   │       └── Navbar.tsx     # Responsive navigation bar with active state
│   ├── config/
│   │   ├── navigation.ts      # Centralized navigation items
│   │   └── site.ts            # Site metadata configuration
│   ├── constants/
│   │   └── index.ts           # Route, colour, and font constants
│   ├── lib/
│   │   ├── postgres/
│   │   │   ├── client.ts      # Singleton PostgreSQL connection pool
│   │   │   └── index.ts
│   │   └── redis/
│   │       ├── client.ts      # Singleton Redis client & lifecycle helpers
│   │       └── index.ts
│   ├── schemas/
│   │   └── index.ts           # Zod validation schemas
│   └── types/
│       └── index.ts           # Shared TypeScript types
├── .dockerignore
├── .env.example               # Environment variable template
├── .gitignore
├── .prettierignore
├── .prettierrc
├── compose.yaml               # Next.js, Redis, and PostgreSQL services
├── Dockerfile                 # Multi-stage production Next.js image
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── PROJECT_RULES.md           # Permanent development & design rules
├── README.md
└── tsconfig.json
```

---

## Installation & Environment Setup

### 1. Clone and install dependencies

```bash
git clone https://github.com/Ginuuuuu/UnitedFC.git
cd UnitedFC
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` (for local Node.js development) or `.env` (for Docker Compose):

```bash
cp .env.example .env.local
```

Key environment variables:

| Variable               | Description                       | Example                                                 |
| ---------------------- | --------------------------------- | ------------------------------------------------------- |
| `NODE_ENV`             | Runtime environment               | `development`                                           |
| `NEXT_PUBLIC_SITE_URL` | Public site base URL              | `http://localhost:3032`                                 |
| `REDIS_URL`            | Redis connection URI              | `redis://localhost:6379` (Docker: `redis://redis:6379`) |
| `POSTGRES_HOST`        | PostgreSQL host                   | `localhost` (Docker: `postgres`)                        |
| `POSTGRES_PORT`        | PostgreSQL port                   | `5432`                                                  |
| `POSTGRES_DB`          | PostgreSQL database name          | `unitedfc`                                              |
| `POSTGRES_USER`        | PostgreSQL username               | `unitedfc`                                              |
| `POSTGRES_PASSWORD`    | PostgreSQL password               | Set a local password                                    |
| `DATABASE_URL`         | Full PostgreSQL connection string | `postgresql://user:pass@localhost:5432/unitedfc`        |

Never commit `.env` or `.env.local` files to Git.

---

## Local Development Commands

```bash
npm run dev           # Start Next.js development server
npm run build         # Build production bundle
npm run start         # Start production server
npm run typecheck     # Run TypeScript type checking
npm run lint          # Run ESLint
npm run format        # Format files with Prettier
npm run format:check  # Check Prettier formatting
```

---

## Docker Setup

`compose.yaml` defines three services connected on the internal `unitedfc-network` bridge network:

1. `app` — Production Next.js standalone server (port `3032`)
2. `redis` — Redis 7 Alpine with persistence (`redis_data` volume and `docker/redis/redis.conf`)
3. `postgres` — PostgreSQL 17 Alpine with persistence (`postgres_data` volume)

By default, **Redis and PostgreSQL ports are not exposed publicly** on the host; the Next.js service communicates with them internally via `redis://redis:6379` and `postgres:5432`.

```bash
# Build and start all services
docker compose up --build -d

# View service logs
docker compose logs -f

# Check container status and health
docker compose ps

# Stop services (preserving volumes)
docker compose down
```

---

## Redis & PostgreSQL Integration

- **Redis module:** `src/lib/redis/` (`getRedisClient`, `connectRedis`, `disconnectRedis`, `checkRedisConnection`)
- **PostgreSQL module:** `src/lib/postgres/` (`getPostgresPool`, `disconnectPostgres`, `checkPostgresConnection`)
- Both modules use `server-only` and `globalThis` singletons so connections are reused safely across Next.js reloads and never bundled into client components.
- **`GET /api/health`** verifies live connectivity to both Redis (`PING`) and PostgreSQL (`SELECT 1`).

---

## Available Routes

| Route            | Page            | Description                                                           |
| ---------------- | --------------- | --------------------------------------------------------------------- |
| `/`              | Home            | Home page scaffold                                                    |
| `/story`         | Story & Journey | Story & Journey page scaffold                                         |
| `/founding-team` | Founding Team   | Founding Team page scaffold                                           |
| `/squad`         | Squad           | Squad page scaffold                                                   |
| `/divup`         | DIVUP           | DIVUP page scaffold (explainer, stats, past & next game info planned) |
| `/contact`       | Contact Us      | Contact Us page scaffold                                              |
| `/api/health`    | Health API      | JSON health endpoint for Redis and PostgreSQL                         |

---

## Git Workflow

1. Pull the latest changes on `main` before starting new work.
2. Make focused, incremental changes that follow [`PROJECT_RULES.md`](./PROJECT_RULES.md).
3. Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build` before committing.
4. Commit each completed milestone with a clear message and push without force-pushing.
