# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**vat-tu-nong-nghiep** — Vietnamese agricultural supplies management system.

This is a **greenfield EPS Framework workspace** — the EPS (Engineering Process System) workflow framework is installed but no application code exists yet. The project has not been initialized with a tech stack (currently set to `"unknown"` in `.claude/config/project-config.json`).

## EPS Workflow Commands

The EPS framework provides a structured engineering workflow. Key commands available:

| Command | Purpose |
|---------|---------|
| `/config-project` | Initialize project config (detect stack, set source roots, RAG) |
| `/research` | Research mode — Unified KB Builder (state-aware, multi-model) |
| `/innovate` | Innovation engine — Unified Decision Engine with auto-chain design |
| `/design --srs` | Create Software Requirements Specification |
| `/design --basic` | Create Basic Design document |
| `/design --detail` | Create Detail Design (FDD, BDD, API contracts) |
| `/design --test` | Create Test Plan |
| `/plan` | Create implementation plan (multi-model with 3 plans) |
| `/execute` | Execute approved plan |
| `/validate` | Validate code/feature coherence |
| `/architect` | Architecture docs (5 phases: Interview, ADRs, Feature Map, Documents, Estimation) |

**Workflow**: `/research` → `/innovate` → `/design --srs` → `/design --basic` → `/design --detail` → `/plan` → `/execute` → `/validate`

## Current Project State

- **No application source code exists** — no `src/`, `lib/`, `app/` directories
- **No build tooling** — no TypeScript, ESLint, Prettier, bundler config
- **No test framework** — only placeholder `npm test` script
- **No CI/CD** — no GitHub Actions, Docker
- **Tech stack**: Not selected (`"unknown"` in project-config.json)
- **Dependencies**: `dotenv` ^17.4.2, `eps-workflow` (local symlink)

## Project Configuration

Key configuration files in `.claude/`:
- `.claude/config/project-config.json` — Project tech stack, source roots, RAG endpoints
- `.claude/config/rag-server.json` — HippoRAG at `http://localhost:8000`, embedding at `http://localhost:8080` (BAAI/bge-m3)
- `.claude/config/external-apis.json` — Gemini 3.1 Pro, Redmine at `https://redmine.eplatform.vn`
- `.claude/settings.json` — Permissions, hooks (workflow gates, architecture awareness, commit guard)
- `.claude/rules/` — Architecture rules per stack (NestJS, NextJS, FastAPI, Java, React, etc.)

## Development Setup (To Be Done)

Since this is a fresh project, the following will need to be configured once a tech stack is selected:

1. **Run `/config-project`** to detect/initialize the tech stack
2. **Choose framework** — options from rules: NestJS, NextJS, FastAPI, React, Java, React ThreeJS, Modulith
3. **Add build/lint/test scripts** to `package.json`
4. **Create `.env.example`** and `.gitignore`
5. **Configure test framework** per quality-baseline.md rule #5 (vitest/jest with coverage from first sub-plan)
6. **Set up database migrations** based on selected backend stack

## Running the Project

Currently no runnable application exists. After stack selection and implementation:

```bash
# Install dependencies
npm install

# Will be available after implementation:
# npm run dev      # Development server
# npm run build    # Production build
# npm run start    # Production server
# npm run test     # Test suite
# npm run lint     # Linting
# npm run typecheck # Type checking
```

## Testing

No tests exist yet. Test framework will be chosen during `/design --srs` aligned with the selected stack. Test ID conventions from framework:
- `UT-BE-*` — Unit Test Backend
- `UT-FE-*` — Unit Test Frontend
- `IT-API-*` — Integration Test API
- `IT-DB-*` — Integration Test DB
- `E2E-*` — End-to-End
- `MT-*` — Manual Test
- `ST-*` — Security Test

## Quality Gates (from EPS Framework)

| Gate | Requirement |
|------|-------------|
| Q1 | ≥80% evidence |
| Q2 | Unique IDs |
| Q3 | Bilingual ≥60% |
| Q4 | Interfaces only |

## Architecture Rules

Stack-specific rules in `.claude/rules/`:
- `backend-nestjs.md` — NestJS backend
- `backend-fastapi.md` — FastAPI backend
- `backend-java.md` — Java backend
- `frontend-nextjs.md` — Next.js frontend
- `frontend-react.md` — React frontend
- `frontend-react-threejs.md` — React ThreeJS frontend
- `modulith-java.md` — Java modulith
- `infrastructure.md` — Infrastructure
- `quality-baseline.md` — Cross-cutting quality rules

## Important Notes

- The `.claude/CLAUDE.md` file is an **uninitialized template** with placeholders (`{{PROJECT_NAME}}`, `{{STACK}}`, `{{STACK_RULES}}`)
- The EPS framework core lives in `../../AIThucChien/eps-workflow` (symlinked as `node_modules/eps-workflow` and `.claude/core`)
- No application code should be written before completing `/design --srs` and `/design --basic`
- All implementation must go through `/plan` and `/execute` phases for quality gates