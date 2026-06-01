# Zyra Counselor Student Action Center

A full-stack mini feature for counselors to quickly understand a student's profile, urgent work, unread messages, and task status. This repository is structured as a small monorepo with a React/Vite frontend and a Node.js/Express backend.

## Tech Stack

- Frontend: React, TypeScript, Vite
- Server state: TanStack React Query
- Client UI state: Zustand
- Backend: Node.js, Express, TypeScript
- Data: required mock data copied into the backend
- Tests: Vitest for backend aggregation and validation logic
- UI: custom responsive CSS with a simplified soft theme, smooth scrolling, accessible focus states, and interactive cards/controls

## Project Structure

```txt
apps/
  backend/
    src/
      data/zyra-mock-data.ts
      lib/actionCenter.ts
      routes/students.ts
      routes/tasks.ts
      server.ts
  frontend/
    src/
      api/actionCenterApi.ts
      components/
      store/actionCenterStore.ts
      types/
```

The required mock data is committed at `apps/backend/src/data/zyra-mock-data.ts`. The backend imports this file directly, so no extra root-level mock data file is needed for GitHub review.

## Setup

Install dependencies from the repository root:

```bash
npm install
```

Run the frontend and backend together:

```bash
npm run dev
```

The apps run at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

Run checks:

```bash
npm run typecheck
npm run test
npm run build
```

## API Contract

### `GET /students/:id/action-center`

Returns the aggregated action center for a student.

Path params:

- `id`: student ID, for example `stu_001`

Success response:

```json
{
  "student": {
    "id": "stu_001",
    "name": "Maya Patel",
    "email": "maya.patel@school.edu",
    "grade": 11,
    "gpa": 3.2,
    "counselorId": "csl_001",
    "enrollmentStatus": "at_risk"
  },
  "tasks": [],
  "messages": {
    "unreadCount": 2,
    "items": []
  },
  "summary": {
    "totalTasks": 5,
    "openTasks": 4,
    "completedTasks": 1,
    "overdueTasks": 1,
    "urgentTasks": 2,
    "nextDueDate": "2026-05-28"
  },
  "urgency": {
    "level": "urgent",
    "reasons": ["Student is marked at risk"]
  }
}
```

Error response:

```json
{
  "error": "STUDENT_NOT_FOUND",
  "message": "No student found for id 'unknown'."
}
```

### `PATCH /tasks/:taskId/status`

Updates a task status in the in-memory mock data.

Path params:

- `taskId`: task ID, for example `tsk_001`

Request body:

```json
{
  "status": "completed"
}
```

Allowed statuses:

- `todo`
- `in_progress`
- `completed`

Success response:

```json
{
  "task": {
    "id": "tsk_001",
    "studentId": "stu_001",
    "title": "Submit FAFSA application",
    "description": "Deadline is approaching. Student has not started the form.",
    "status": "completed",
    "priority": "urgent",
    "dueDate": "2026-06-05",
    "createdAt": "2026-05-13T14:00:00Z",
    "updatedAt": "2026-06-01T00:00:00.000Z"
  }
}
```

Invalid status response:

```json
{
  "error": "INVALID_TASK_STATUS",
  "message": "Task status must be one of the allowed values.",
  "allowedStatuses": ["todo", "in_progress", "completed"]
}
```

## Architecture Note

The backend owns the required mock data and exposes a focused REST API. The `GET /students/:id/action-center` endpoint aggregates student profile data, tasks, all sorted messages with unread counts, summary counts, and urgency reasons into a frontend-friendly response. The `PATCH /tasks/:taskId/status` endpoint validates status changes and updates the in-memory task record.

The frontend treats the backend as the source of truth. TanStack React Query handles fetching, loading states, error states, mutations, and cache invalidation after status updates. Zustand is intentionally limited to lightweight UI state: the selected student and the active task filter.

The UI is organized around the counselor workflow: first the student summary and focused action counts, then task status updates, unread notifications, and the most important urgency signals. The page intentionally avoids overloading new users with unnecessary details while keeping task updates one click away.

The visual system is implemented in `apps/frontend/src/styles.css` with a restrained teal/neutral palette, responsive grids, reusable component classes, smooth scrolling, hover/active states, loading skeletons, and mobile breakpoints.

## Submission Checklist

- Exact mock data is included in the project under `apps/backend/src/data/zyra-mock-data.ts`.
- Backend exposes `GET /students/:id/action-center` for the aggregated counselor view.
- Backend exposes `PATCH /tasks/:taskId/status` for task status updates with validation.
- Frontend handles loading, error, empty, and mutation states.
- Frontend is responsive and uses a simplified, welcoming, interactive theme.
- Backend tests cover aggregation, missing students, and task status validation.
- `npm run typecheck`, `npm run test`, and `npm run build` should pass before pushing.

## Tradeoffs

- The mock data is in-memory, so task status changes reset when the backend restarts.
- The assessment mentions MongoDB and Elasticsearch in the broader role description, but the core task asks for exact mock data. This implementation keeps persistence intentionally simple and focused on the required feature.
- Dates are evaluated against `2026-06-01` so the overdue and urgency behavior remains deterministic during review.

## Task 2 (Bonus): Production Readiness

### Quality and Reliability Improvements

- Added backend request logging middleware that logs method, URL, status code, latency, and request ID.
- Added request ID propagation:
  - Reads `x-request-id` if provided by caller.
  - Generates a UUID when missing.
  - Returns `x-request-id` in response headers.
- Added centralized backend error handling middleware:
  - 404 responses include `requestId`.
  - 500 responses include a stable error shape and `requestId`.
- Refactored server bootstrap to use `createApp()` for better testability and clean integration testing.

### Performance Decisions and Tradeoffs

- Kept request logging synchronous to ensure every request has an audit trail in development and assessment environments.
- Used lightweight structured log strings instead of heavier logging frameworks to avoid extra runtime overhead and keep setup simple.
- Measured per-request latency using `process.hrtime.bigint()` for high-resolution timing with minimal cost.
- Preserved React Query cache invalidation strategy after task updates as the safest correctness-first approach for a small feature.
  - Tradeoff: invalidating and refetching is slightly more expensive than optimistic cache mutation, but reduces stale-state risk.

### Added Tests

- Backend integration test:
  - `apps/backend/src/app.integration.test.ts`
  - Verifies API response correctness and request ID behavior.
- Frontend test:
  - `apps/frontend/src/components/TaskList.test.tsx`
  - Verifies task rendering and status-change callback wiring.

### Test Run Log (Evidence)

Example local run:

```bash
npm run test
```

Expected outcome:

- Backend Vitest suite passes (unit + integration tests).
- Frontend Vitest suite passes (component test).

Submission evidence file included in repo: `TEST_RUN_LOG.md`.
You can also use CI logs from your GitHub Actions run as submission evidence for Task 2.

Optional screenshot evidence path:

- `docs/task2-test-run.png`

![Task 2 Test Run](docs/task2-test-run.png)
