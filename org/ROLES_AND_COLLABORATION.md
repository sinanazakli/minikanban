# Roles and Collaboration

The Mini Ticket Board project is implemented by a small team using Vibe-Coding tools. Roles and collaboration patterns are defined to ensure clarity and shared ownership.

---

## 1. Roles

**Driver**

- Operates the main development environment (VS Code).
- Applies suggestions from AI tools to the codebase.
- Ensures the project compiles and runs after changes.
- Keeps an eye on consistency in code structure and formatting.

**Prompt Engineer**

- Crafts and refines prompts for Vibe-Coding tools (e.g., GitHub Copilot, Codex CLI, Gemini CLI).
- Iteratively improves prompts based on the quality of tool output.
- Documents key prompts, patterns, and issues in `AGENTS.md`.

**QA / Tester**

- Uses the `TESTING_CHECKLIST.md` to verify the core user journeys.
- Reports bugs, edge cases, or confusing UI elements.
- Ensures that core flows work on a clean start of the application.

**Presenter**

- Prepares the 5-minute presentation.
- Coordinates the demo flow with the team.
- Ensures that the use of Vibe-Coding tools is clearly highlighted.

---

## 2. Role Rotation

- At project start, roles are assigned clearly.
- During the project, at least one **Driver ↔ Prompt Engineer** rotation is performed.
- This ensures that multiple team members gain experience in both tool operation and prompt design.

---

## 3. Collaboration Principles

- Scope decisions (e.g., which stretch goals to implement) should be made quickly and documented briefly.
- Documentation updates should be done close in time to implementation changes.
- When in doubt, decisions should favor:
  - A stable demo,
  - A clear user journey,
  - A simple implementation.

---

## 4. Git and Repository Workflow (suggested)

- Main branch: `main`
- Additional branches as needed, e.g.:
  - `feature/backend-projects`
  - `feature/backend-tickets`
  - `feature/frontend-board-ui`
- Pull Requests should be reviewed by at least one other team member (short, pragmatic review).
- Commit messages should be concise and descriptive, for example:
  - `feat: add project creation endpoint`
  - `feat: implement ticket move actions`
  - `chore: add setup script and update README`

---

## 5. Documentation Responsibilities

- `AGENTS.md` is updated continuously during development with actual prompts, tool issues, and workarounds.
- `README.md` and `IMPLEMENTATION_PLAN.md` are updated when major architectural decisions change.
- `PRESENTATION_OUTLINE.md` is updated shortly before the final demo to match the actual implementation.
