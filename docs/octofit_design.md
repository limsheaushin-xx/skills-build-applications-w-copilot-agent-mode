# OctoFit Tracker Design Decision

## Purpose

This document captures the design choices for the OctoFit Tracker multi-tier application and resolves the architectural questions raised by the existing project materials. The goal is to define a consistent, practical implementation that matches the repository instructions, the generated backend code, and the app requirements.

## Inputs reviewed

The design was based on the following project artifacts:

- The project overview in [README.md](../README.md)
- The product story in [docs/octofit_story.md](octofit_story.md)
- The setup instructions in [.github/instructions/octofit_tracker_setup_project.instructions.md](../.github/instructions/octofit_tracker_setup_project.instructions.md)
- The backend rules in [.github/instructions/octofit_tracker_django_backend.instructions.md](../.github/instructions/octofit_tracker_django_backend.instructions.md)
- The initial backend code under [octofit-tracker/backend/src](../octofit-tracker/backend/src)

## Architecture concerns

### 1. Multi-tier separation must be explicit

The app is intended to be a multi-tier application with a presentation layer, a logic/API layer, and a data layer. This separation is important because each tier has different responsibilities:

- Presentation tier: user interface, interaction flow, routing, and client-side state
- Logic tier: business rules, validation, auth, API endpoints, orchestration of data operations
- Data tier: persistence, schema validation, relationships, and query efficiency

Without a clear boundary, the project would quickly become a tightly coupled monolith and would be harder to extend as features like workouts, teams, leaderboard aggregation, and profile management expand.

### 2. The technological stack

The app should therefore use:

- React 19 + Vite for the presentation layer
- Express + TypeScript for the API layer
- MongoDB + Mongoose for data persistence

Using Django would create a mismatch with the generated backend code and the repository setup rules, so it would increase confusion and reduce implementation velocity.

### 3. The application requires a strong domain model

The app features imply domain entities that must be modeled clearly:

- Users and profiles
- Teams and memberships
- Activities and workout logs
- Leaderboard entries and score aggregation
- Workout suggestions or recommendations

These entities are naturally handled by Mongoose models in MongoDB. The project already has a database connection utility and a seed script placeholder, which is a good starting point for a MongoDB-backed model layer.

### 4. API design should support client independence

The frontend should not be tightly coupled to database access or server-side rendering. A RESTful API under /api ensures a clean contract between the browser and the server. Separating the API layer from the frontend makes it easier to add mobile clients or admin tooling later without rewriting business logic.

### 5. Security and scalability must be considered early

The app includes user authentication and profiles, so the design should include:

- password hashing with a secure library
- JWT-based or session-based auth tokens
- role checks for teacher/admin features versus student features
- validation on user input before writing to MongoDB
- protection for confidential student data

This will help the application remain safe as the social and competitive features grow.

## Design decision

### Adopt a three-tier architecture

The application will be implemented as a three-tier system:

1. Presentation tier
   - React 19 with Vite
   - Bootstrap for styling
   - react-router-dom for page navigation
   - API consumption through fetch/axios patterns

2. Logic/API tier
   - Node.js LTS
   - Express
   - TypeScript
   - REST APIs under /api/
   - Validation, auth, leaderboard calculations, and domain logic

3. Data tier
   - MongoDB
   - Mongoose models and schemas
   - Database connection via environment-driven configuration

### Why this architecture is the best fit

- It matches the repository’s explicit setup instructions and the code that has already been scaffolded.
- It supports a clean separation of concerns across UI, logic, and persistence.
- It is well-suited to the fitness app’s feature set, including activity logging, score tracking, challenge logic, and team management.
- It is easy to test and extend as the app grows.

## Proposed application structure

```text
octofit-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── scripts/
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
└── docs/
    └── octofit_story.md
```

## Major design choices

### API contract conventions

- Base API routes under /api
- Resource-oriented endpoints, for example:
  - /api/auth
  - /api/users
  - /api/teams
  - /api/activities
  - /api/leaderboard
  - /api/workouts
- Use JSON payloads and consistent HTTP status codes

### Data model approach

Use Mongoose models for the core collections:

- User
- Team
- Activity
- LeaderboardEntry
- WorkoutSuggestion

This keeps persistence logic consistent with the rest of the project and ensures schema validation and indexing are built into the backend.

### Frontend state and composition

The frontend should remain focused on UI concerns and interaction flows. It will:

- render dashboard, profile, team, and leaderboard screens
- call backend endpoints through a small API client layer
- keep local UI state for forms, filters, and view transitions
- avoid direct database logic or business rules

### Environment and deployment concerns

The project instructions specify the following public ports:

- 8000 for the API tier
- 5173 for the frontend
- 27017 for the database tier

The app should therefore use environment variables and base URL calculation logic that is compatible with GitHub Codespaces and local development. This keeps the app flexible while still matching the expected setup.

## Risks and mitigations

### Risk: conflicting stack guidance

Mitigation: follow the setup instructions and scaffolded backend code as the default implementation standard.

### Risk: overloading the API with business logic

Mitigation: keep controllers thin and push domain rules into services or model utilities.

### Risk: unstructured data model growth

Mitigation: define clear Mongoose schemas and indexes from the beginning, especially for user lookups and leaderboard queries.

### Risk: security issues around student data

Mitigation: hash passwords, validate inputs, and restrict teacher-only endpoints.

## Final recommendation

Implement OctoFit Tracker as a React frontend, Express/TypeScript API, and MongoDB data layer. This is the most consistent and maintainable design based on the repository guidance, the generated code, and the app requirements. It will also align with the expected multi-tier communication model and the current project environment.

This design provides a clean foundation for the subsequent implementation phases: scaffolding the API, defining Mongoose models, wiring the frontend to the API, and adding the leaderboard, team, and workout features.
