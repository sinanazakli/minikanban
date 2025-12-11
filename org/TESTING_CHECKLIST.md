# Testing Checklist – Mini Ticket Board

This checklist is used to validate the core user journeys and basic stability of the application before the demo.

---

## 1. Setup and Start

- [ ] `./scripts/setup.sh` runs without errors on a clean machine.  
- [ ] The backend starts successfully using `npm run dev` in `/server`.  
- [ ] The frontend starts successfully using `npm run dev` in `/client`.  
- [ ] The frontend can communicate with the backend (no CORS errors, no network errors).

---

## 2. Projects

- [ ] On loading the app, the Projects page is visible (or reachable via navigation).  
- [ ] Existing projects (if any) are listed correctly.  
- [ ] A new project can be created using the project name form.  
- [ ] After creation, the new project appears in the list.  
- [ ] A project can be selected, opening the corresponding board view.

---

## 3. Board View and Tickets – Core Journeys

### 3.1 Board Rendering

- [ ] On opening a project’s board, three columns are visible:  
  - [ ] To Do  
  - [ ] In Progress  
  - [ ] Done  

### 3.2 Ticket Creation

- [ ] The board view contains a form to create a new ticket.  
- [ ] The form has a required `title` field.  
- [ ] The form has an optional `description` field.  
- [ ] When a valid ticket is submitted:  
  - [ ] The ticket appears in the `To Do` column.  
  - [ ] The title is displayed correctly.  
  - [ ] The description is displayed correctly if provided.  
- [ ] When the title is missing, the app either prevents submission or shows a clear error.

### 3.3 Ticket Movement

- [ ] For a ticket in `To Do`, there is a clear way to move it to `In Progress` (button or similar).  
- [ ] After moving, the ticket is no longer in `To Do` and appears in `In Progress`.  
- [ ] For a ticket in `In Progress`, there is a clear way to move it to `Done`.  
- [ ] After moving, the ticket is no longer in `In Progress` and appears in `Done`.  

Optional (if implemented):

- [ ] Tickets can be moved backwards (e.g., from `Done` to `In Progress`).  

---

## 4. Persistence

- [ ] After stopping and restarting the backend and frontend, existing projects are still available (database persistence).  
- [ ] Tickets created for a project remain in the database and are visible after restart.  

---

## 5. UI and UX

- [ ] Columns are clearly separated visually.  
- [ ] Tickets are rendered as distinct cards or list entries.  
- [ ] Interactive elements (buttons, forms) are clearly labeled and usable.  
- [ ] No major layout issues (e.g., overlapping elements, unreadable text).  

---

## 6. Stability and Console Errors

- [ ] No unhandled exceptions in the backend logs during normal operations.  
- [ ] No critical errors in the browser console during normal usage.  
- [ ] Network requests either succeed or fail with meaningful error messages.  

This checklist can be extended based on stretch goals or additional features implemented by the team.
