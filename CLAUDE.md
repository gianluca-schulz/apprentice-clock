# Apprentice Clock

Project instructions for Claude Code. Gianluca's personal rules (`~/.claude/CLAUDE.md`) apply on top of these. Where this file and his personal rules differ, his personal rules win.

## What the product is

A web app for apprentices to keep their training log. Today a user can sign up, log in, and write, list, change and delete **daily reports** (one per day, with a title and a description). Time tracking (clock-in and clock-out, and a report required before clocking out) is planned in later steps, not built yet. See `README.md` and `docs/data-model.md`.

The project is Gianluca's own product, built in his internship at Gartz Ventures. He must be able to explain everything in it.

## Stack

| Part | Technology |
| --- | --- |
| Backend (`backend/`) | Python 3.13, FastAPI, async SQLAlchemy 2, Alembic, Pydantic v2, `uv` |
| Database | PostgreSQL 17 |
| Webapp (`webapp/`) | Next.js (App Router, `src/`), React, TypeScript (strict), Tailwind, `pnpm` |
| Run everything | Docker Compose (`docker-compose.yml`) |
| CI | GitHub Actions: `backend-ci.yml` and `webapp-ci.yml` |

Node is pinned in `webapp/.nvmrc`. Run `nvm use` in `webapp/`.

## Where things are

- `backend/app/api/`: routers (`auth.py`, `report.py`, `health.py`)
- `backend/app/services/`: business logic, raises its own exceptions
- `backend/app/models/` and `backend/app/schemas/`: database models and request/response schemas
- `backend/tests/`: `unit/` and `integration/` (integration tests use a real Postgres through testcontainers, so Docker must run)
- `backend/migrations/`: Alembic migrations
- `webapp/src/app/`: pages and layouts
- `webapp/src/lib/config.ts`: the backend URL from `NEXT_PUBLIC_BACKEND_URL`
- `docs/data-model.md`: the data model and the decisions behind it

## How to run and check things

Everything, from the repo root (needs `backend/.env`, copy `backend/.env.example`):

```bash
docker compose up --build
```

Webapp at `localhost:3000`, backend at `localhost:8000`, database at `localhost:5433`.

Webapp checks, in `webapp/`:

```bash
pnpm lint
pnpm build
```

Backend checks, in `backend/`. These are the same three commands as the CI:

```bash
uv run ruff check
uv run ruff format --check
uv run pytest
```

## Next.js version

This is a recent Next.js with breaking changes. Before writing webapp code, read the relevant guide in `webapp/node_modules/next/dist/docs/` (see `webapp/AGENTS.md`). Do not rely on what you remember of older versions.

## Rules for working with Gianluca

- **`backend/` and everything outside `webapp/` that is code is his.** Never edit it. Explain, review and suggest.
- **Never run Git commands that change anything.** He makes every commit. If Claude wrote code in a commit, he adds Claude as co-author.
- **Small changes, one issue at a time**, ideally under about 300 changed lines per pull request.
- **Plan first** for anything bigger than a small fix, and let him read and correct the plan before anything is built.
- **Explain every new library** before adding it, and get his agreement.
- **Made-up data** lives in one clearly named file, so it is easy to replace with the real API.
- **Do not write** the API helper, the auth guard, form submission or error handling in the webapp. He writes those by hand.
- **Done means:** `pnpm lint` and `pnpm build` pass, every screen has its empty, loading and error state, it works at desktop and phone width, and the accessibility basics hold (headings in order, readable contrast, a label on every input, reachable by keyboard).
- **Conventions:** conventional commits (`feat`, `fix`, `chore`, `refactor`, `docs`), branches `<type>/<issue>-<slug>`, squash merge, `Closes #<issue>` in the pull request, and an "In my own words" section written by him.
