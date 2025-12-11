# Implementation Plan – Mini Ticket Board

This implementation plan breaks the project into phases covering backend, frontend, database, and setup script. Each phase consists of concrete tasks that can be supported by Vibe-Coding tools.

---

## Phase 1 – Repository and Workspace Setup

**Goal:** Create a working repository structure and initialize base projects for server and client.

**Tasks:**

1. Create Git repository
   - Initialize a new Git repository.
   - Add the documentation files:
     - `README.md`
     - `PROJECT_OVERVIEW.md`
     - `ROLES_AND_COLLABORATION.md`
     - `IMPLEMENTATION_PLAN.md`
     - `AGENTS.md`
     - `TESTING_CHECKLIST.md`
     - `PRESENTATION_OUTLINE.md`

2. Initialize backend (`/server`)
   - Create `/server` directory.
   - Initialize Node.js project:
     - `npm init -y`
   - Install core dependencies (can be done via setup script later):
     - `express`
     - `cors`
     - `dotenv`
     - `@prisma/client`
     - Dev dependencies:
       - `typescript`
       - `ts-node-dev`
       - `@types/node`
       - `@types/express`
       - `prisma`

3. Initialize frontend (`/client`)
   - Create `/client` directory.
   - Use Vite to bootstrap a React + TypeScript app:
     - `npm create vite@latest client -- --template react-ts`
   - Install dependencies (will also be part of setup script):
     - `npm install` inside `/client`.

4. Create basic `scripts/setup.sh`
   - Add initial placeholder script that:
     - Installs server dependencies.
     - Installs client dependencies.
     - Runs Prisma initialization.

---

## Phase 2 – Database and Prisma Setup

**Goal:** Define the database schema and prepare Prisma for migrations.

**Tasks:**

1. Initialize Prisma
   - In `/server`:
     - `npx prisma init`
   - This creates `prisma/schema.prisma` and `.env`.

2. Configure SQLite
   - In `.env`, configure the database URL, for example:
     - `DATABASE_URL="file:./dev.db"`

3. Define schema
   - In `prisma/schema.prisma`, define models:

     - `Project` with fields:
       - `id` (Int, id, default autoincrement)
       - `name` (String)
       - `createdAt` (DateTime, default `now()`)

     - `Ticket` with fields:
       - `id` (Int, id, default autoincrement)
       - `projectId` (Int, relation to Project)
       - `title` (String)
       - `description` (String?)
       - `status` (enum: `todo`, `in_progress`, `done`)
       - `createdAt` (DateTime, default `now()`)
       - `updatedAt` (DateTime, updatedAt)

4. Run migration
   - Create and run the first migration:
     - `npx prisma migrate dev --name init`

---

## Phase 3 – Backend API (Projects and Tickets)

**Goal:** Provide REST endpoints for managing projects and tickets.

**Tasks:**

1. Express server setup
   - Create `src/index.ts` in `/server`.
   - Initialize an Express app with:
     - JSON body parsing.
     - CORS enabled.
     - Basic health check route (`GET /health`).

2. Project routes
   - `GET /api/projects`
     - Returns all projects.
   - `POST /api/projects`
     - Accepts `{ name: string }`.
     - Validates that `name` is not empty.
     - Creates a new project and returns it.

3. Ticket routes
   - `GET /api/projects/:projectId/tickets`
     - Returns all tickets for a given project.
   - `POST /api/projects/:projectId/tickets`
     - Accepts `{ title: string; description?: string }`.
     - Validates `title`.
     - Sets `status` to `todo`.
     - Creates a ticket and returns it.
   - `PATCH /api/tickets/:ticketId`
     - Accepts `{ status?: 'todo' | 'in_progress' | 'done'; title?: string; description?: string }`.
     - Updates the specified fields of a ticket.

4. Basic error handling and logging
   - Add simple error responses (400/404/500) where appropriate.
   - Log errors to the console.

---

## Phase 4 – Frontend: Project List and Project Creation

**Goal:** Allow users to see existing projects and create a new one.

**Tasks:**

1. API abstraction
   - Create `/client/src/api` folder.
   - Implement a small API helper (e.g. `apiClient.ts`) to call the backend (`fetch` or `axios`).

2. Project list view
   - In `App.tsx` or a dedicated `ProjectsPage` component:
     - Fetch projects from `GET /api/projects`.
     - Display the list of projects with their names.
     - Provide an action to select a project (e.g. click navigates to `ProjectBoardPage`).

3. Project creation form
   - Simple form with one input: project name.
   - On submit:
     - Call `POST /api/projects`.
     - On success, refresh the project list and/or navigate to the new project’s board.

4. Navigation
   - Implement a simple navigation mechanism (React Router or minimal state-based view switching) to move between project list and board view.

---

## Phase 5 – Frontend: Board View and Tickets

**Goal:** Implement the per-project board and ticket management.

**Tasks:**

1. Board layout
   - Create a `ProjectBoardPage` component.
   - Layout three columns:
     - To Do
     - In Progress
     - Done

2. Ticket type and state
   - Define a `Ticket` type in the frontend matching the backend response.
   - Fetch tickets for the selected project from `GET /api/projects/:projectId/tickets`.
   - Group tickets by status for rendering in columns.

3. Ticket creation form
   - Place a form in the board view:
     - `title` (required)
     - `description` (optional)
   - On submit:
     - Call `POST /api/projects/:projectId/tickets`.
     - Refresh the ticket list.

4. Ticket move actions
   - On each ticket, provide buttons such as:
     - “Move to In Progress”
     - “Move to Done”
   - On click:
     - Call `PATCH /api/tickets/:ticketId` with new status.
     - Refresh ticket list in the frontend.

---

## Phase 6 – Setup Script and Start Commands

**Goal:** Ensure the project can be set up and started easily on a clean machine.

**Tasks:**

1. Implement `scripts/setup.sh`
   - Install dependencies:
     - `cd server && npm install`
     - `cd client && npm install`
   - Initialize Prisma:
     - `cd server && npx prisma generate`
   - Run migrations:
     - `cd server && npx prisma migrate dev --name init` (if not already run).

2. Define `package.json` scripts
   - In `/server/package.json`:
     - `"dev": "ts-node-dev src/index.ts"`.
   - In `/client/package.json`:
     - `"dev": "vite"`.

3. Verify combined startup
   - Confirm that:
     - Backend runs and listens on e.g. `http://localhost:4000`.
     - Frontend runs on e.g. `http://localhost:5173` and can reach the backend.

---

## Phase 7 – Testing, Polish, and Presentation Prep

**Goal:** Stabilize core flows, improve clarity, and prepare the demo.

**Tasks:**

1. Run through `TESTING_CHECKLIST.md` manually.
2. Fix critical issues that break the user journey.
3. Apply basic styling for readability (padding, colors, card layout).
4. Update `AGENTS.md` with final prompts and lessons learned.
5. Align `PRESENTATION_OUTLINE.md` with reality and do at least one dry run of the demo.
