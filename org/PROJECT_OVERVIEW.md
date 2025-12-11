
---

## 3. PROJECT_OVERVIEW.md

```md
# Project Overview – Mini Ticket Board

## 1. Problem Statement

Small teams and individuals often need a lightweight way to manage tasks without using heavyweight tools like Jira or complex SaaS platforms. For learning purposes in the Bootcamp, a simple, focused application is needed that demonstrates:

- A clear, end-to-end user journey.
- Basic full-stack architecture (frontend + backend + database).
- Effective use of Vibe-Coding tools.

The **Mini Ticket Board** addresses this by providing a minimal, yet functional, multi-project task board.

---

## 2. Solution: Mini Ticket Board with Projects

The application provides:

1. **Project Management**
   - List all projects stored in the database.
   - Create a new project via a simple form (project name).
   - Select a project to open its ticket board.

2. **Per-Project Ticket Board**
   - Each project has its own board with three columns:
     - `To Do`
     - `In Progress`
     - `Done`
   - Tickets are associated with a project via `projectId` in the database.

3. **Ticket Management**
   - Create a new ticket in a project:
     - Required: `title`
     - Optional: `description`
     - Initial status: `todo`
   - Move a ticket through the workflow:
     - `todo` → `in_progress` → `done`
   - Optionally allow moving backwards.

4. **Persistence**
   - All projects and tickets are stored in a SQLite database using Prisma as ORM.
   - On app restart, the state of all projects and tickets remains available.

---

## 3. Domain Model

Proposed database schema (high-level):

- **Project**
  - `id` (integer, primary key)
  - `name` (string)
  - `createdAt` (datetime)

- **Ticket**
  - `id` (integer, primary key)
  - `projectId` (foreign key to `Project`)
  - `title` (string)
  - `description` (string, optional)
  - `status` (enum: `todo`, `in_progress`, `done`)
  - `createdAt` (datetime)
  - `updatedAt` (datetime)

The exact type definitions will be generated and refined via Prisma.

---

## 4. Core User Journeys (Mandatory)

### User Journey 1: Create a Project

- User opens the application.
- User sees a list of existing projects and a form to create a new project.
- User enters a project name and saves.
- A new project appears in the project list.
- User selects the project and is navigated to the project’s board view.

### User Journey 2: Create a Ticket in a Project

- User is on the board view of a selected project.
- User sees three columns: `To Do`, `In Progress`, `Done`.
- User fills a form for a new ticket (title required, optional description).
- User submits the form.
- The new ticket appears in the `To Do` column.

### User Journey 3: Move a Ticket Across Columns

- User sees one or more tickets in the `To Do` column.
- For a given ticket, user triggers a “move” action (button or drag & drop).
- Ticket moves from:
  - `To Do` → `In Progress`
  - `In Progress` → `Done`
- The column contents update accordingly.

---

## 5. Stretch Goals (Optional)

Only if there is time left after the core journeys are stable:

- Delete a ticket.
- Edit a ticket (title/description).
- Delete a project (with safeguard, e.g., confirmation).
- Search or filter tickets in a project.
- Add simple priorities or tags.
- Drag & drop interactions for moving tickets.
- Persist user preferences (e.g., last opened project).

These stretch goals are not required for evaluation but can be mentioned as “Next Steps” in the presentation.

---

## 6. Non-Goals

The following are explicitly out of scope for this project:

- Authentication and authorization.
- Multi-user real-time collaboration.
- Complex role systems or permissions.
- Advanced UI frameworks or design systems.
- Deployment to production environments (optional, but not required).

The project is primarily a **learning exercise for AI-assisted full-stack development** and structured teamwork.
