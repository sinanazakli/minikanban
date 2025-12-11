# Mini Ticket Board – Vibe-Coding Team Project

This repository describes a concrete setup for a small **Mini Ticket Board** application built with Vibe-Coding tools in a team setting.

The goal is to build an end-to-end, database-backed application with:

- Multiple **projects**, each with its own ticket board.
- A **board view** per project with three columns:
  - `To Do`
  - `In Progress`
  - `Done`
- Persistent storage of projects and tickets in a **SQLite database**.
- A clear setup script and start commands that work on a clean machine.

The focus is on **AI-assisted development** (minimal manual coding) and a **clean, demonstrable user journey**.

---

## 1. Tech Stack

**Frontend**

- React + TypeScript
- Vite as build tool
- Simple CSS or utility classes for styling (no heavy UI framework required)

**Backend**

- Node.js + Express
- Prisma ORM
- SQLite as local file-based database

**Tooling**

- VS Code as primary editor
- Vibe-Coding tools such as:
  - GitHub Copilot (VS Code Extension)
  - Codex CLI or Gemini CLI (for backend/frontend scaffolding, setup scripts, explanations)
  - Any additional tools required by the Bootcamp, documented in `AGENTS.md`

---

## 2. Repository Structure (proposed)

```text
/mini-ticket-board
  /client              # Frontend (React + TypeScript + Vite)
    package.json
    vite.config.ts
    src/
      main.tsx
      App.tsx
      components/
      api/
  /server              # Backend (Node.js + Express + Prisma + SQLite)
    package.json
    prisma/
      schema.prisma
    src/
      index.ts
      routes/
      models/
  /scripts
    setup.sh           # Setup script for install + DB init
  README.md
  PROJECT_OVERVIEW.md
  IMPLEMENTATION_PLAN.md
  ROLES_AND_COLLABORATION.md
  AGENTS.md
  TESTING_CHECKLIST.md
  PRESENTATION_OUTLINE.md
