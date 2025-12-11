# AGENTS – Vibe-Coding Configuration

This document describes how AI tools are used in the Mini Ticket Board project and provides concrete prompts for backend, frontend, database, and setup script tasks.

---

## 1. Tools

The exact tools may vary depending on Bootcamp requirements, but a typical setup can include:

1. **GitHub Copilot (VS Code Extension)**
   - Type: IDE extension / AI pair programmer.
   - Purpose:
     - Code completion.
     - Generating React components.
     - Suggesting TypeScript typings.
     - Small refactors.

2. **Codex CLI or Gemini CLI**
   - Type: CLI-based coding agent.
   - Purpose:
     - Generating larger code blocks (e.g., Express routes, Prisma models).
     - Explaining error messages.
     - Creating scripts (e.g., `setup.sh`).

Additional tools (e.g. Claude Code, other IDE agents) can be added and documented here.

---

## 2. Project Goal (for AI Agents)

> Build a small, full-stack Mini Ticket Board application with React + TypeScript (frontend) and Node.js + Express + Prisma + SQLite (backend). The app manages multiple projects. Each project has its own ticket board with three columns: To Do, In Progress, Done. Projects and tickets are persisted in a SQLite database. The project must include a setup script to install dependencies, initialize the database, and provide start commands for the dev environment.

---

## 3. Prompt Guidelines

1. **Always mention the stack** in prompts:
   - “React + TypeScript + Vite” for frontend.
   - “Node.js + Express + Prisma + SQLite” for backend.

2. **Use small, focused prompts**:
   - Prefer multiple short prompts to one huge prompt.
   - First ask for structure, then for implementation details, then for refinements.

3. **State constraints explicitly**:
   - No authentication.
   - No external UI framework.
   - Local SQLite DB, no remote DB.

4. **Iterative refinement**:
   - Ask for an initial version.
   - Then ask the tool to improve error handling, typing, or styling.

---

## 4. Example Prompts – Backend & Database

### 4.1. Initialize Express Server

> Using Node.js, Express, and TypeScript, create an `src/index.ts` file for a Express backend server. The server should:  
> - use `express.json()` for JSON parsing,  
> - enable CORS for `http://localhost:5173`,  
> - listen on port 4000,  
> - expose a `GET /health` endpoint returning `{ status: 'ok' }`.  
> Use ES module-style imports compatible with TypeScript and Node.

### 4.2. Define Prisma Schema

> Using Prisma and SQLite, define a schema with two models: `Project` and `Ticket`.  
> - `Project` has `id` (Int, id, default autoincrement), `name` (String), `createdAt` (DateTime, default now), and a relation to many `Ticket`s.  
> - `Ticket` has `id` (Int, id, default autoincrement), `projectId` (Int, relation to Project), `title` (String), `description` (String, optional), `status` (enum with `todo`, `in_progress`, `done`), `createdAt` (DateTime, default now), `updatedAt` (DateTime, updatedAt).  
> Generate the correct Prisma syntax for `schema.prisma` using SQLite as the datasource.

### 4.3. Implement Project Routes

> In the Express backend with Prisma, create routes for projects:  
> - `GET /api/projects`: return all projects ordered by `createdAt` descending.  
> - `POST /api/projects`: accept JSON `{ name: string }`, validate that `name` is not empty, create a new project, and return it.  
> Use async/await and proper error handling (try/catch) with 400/500 status codes where appropriate.

### 4.4. Implement Ticket Routes

> In the Express backend with Prisma, add ticket routes:  
> - `GET /api/projects/:projectId/tickets`: return all tickets for the given project, ordered by `createdAt`.  
> - `POST /api/projects/:projectId/tickets`: accept `{ title: string; description?: string }`, validate `title`, set `status` to `todo`, create a ticket, and return it.  
> - `PATCH /api/tickets/:ticketId`: accept partial updates `{ status?, title?, description? }` with validation for allowed `status` values.  
> Implement robust error handling for not found and invalid input cases.

---

## 5. Example Prompts – Frontend

### 5.1. Basic Layout and Routing

> In a React + TypeScript + Vite app, create a minimal routing setup with two views: `ProjectsPage` and `ProjectBoardPage`.  
> - `ProjectsPage` lists all projects and provides a form to create a new project.  
> - `ProjectBoardPage` shows the board for a selected project id from the URL.  
> Use React Router v6 or a simple state-based routing approach.  
> Provide TypeScript types for the project data loaded from the backend.

### 5.2. Project List and Creation

> Implement a `ProjectsPage` component in React + TypeScript that:  
> - fetches projects from `GET http://localhost:4000/api/projects`,  
> - displays them in a simple list,  
> - includes a controlled form with an input for `project name`,  
> - on submit, sends `POST http://localhost:4000/api/projects` and updates the list.  
> Include basic loading and error states.

### 5.3. Board View and Tickets

> Implement a `ProjectBoardPage` component in React + TypeScript that receives a `projectId` from the route parameters.  
> - Fetch tickets from `GET /api/projects/:projectId/tickets`.  
> - Group tickets by `status` and render them in three columns: To Do, In Progress, Done.  
> - Add a form to create a new ticket with `title` and optional `description`.  
> - On submit, call `POST /api/projects/:projectId/tickets` and refresh the ticket list.  
> - For each ticket, add buttons to move it to the next or previous status, using `PATCH /api/tickets/:ticketId`.

---

## 6. Example Prompts – Setup Script and Start Commands

### 6.1. Create Setup Script (`scripts/setup.sh`)

> Create a Bash script called `scripts/setup.sh` for a monorepo with `/server` and `/client`. The script should:  
> 1. Install server dependencies by running `npm install` inside `/server`.  
> 2. Install client dependencies by running `npm install` inside `/client`.  
> 3. Inside `/server`, ensure Prisma is initialized and run `npx prisma generate`.  
> 4. Inside `/server`, run `npx prisma migrate dev --name init` if no migrations have been applied yet.  
> The script should stop with a non-zero exit code if any step fails. Add `set -e` at the top to enforce this.

### 6.2. Define Start Scripts in `package.json`

> Suggest `package.json` scripts for both `/server` and `/client`:  
> - In `/server/package.json`, add `"dev": "ts-node-dev src/index.ts"`, assuming `src/index.ts` is the entry point.  
> - In `/client/package.json`, add `"dev": "vite"`.  
> Also suggest a root-level documentation snippet for how to run the backend and frontend in two terminals.

---

## 7. Lessons Learned (to be filled during/after implementation)

- **What worked well:**
  - …
- **What was challenging:**
  - …
- **Prompt patterns worth reusing:**
  - …
