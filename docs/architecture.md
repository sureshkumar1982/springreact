# Architecture

## Overview

SpringReact is a monorepo containing two independently deployable services and a shared Postgres database:

```
┌─────────────────┐        HTTP/JSON        ┌──────────────────┐        JDBC        ┌──────────────┐
│  React frontend  │ ───────────────────────▶ │  Spring Boot API  │ ──────────────────▶ │  PostgreSQL   │
│  (Vite, TS)      │ ◀─────────────────────── │  (JWT-secured)     │ ◀────────────────── │              │
└─────────────────┘                          └──────────────────┘                    └──────────────┘
```

## Frontend

- **Vite + React 18 + TypeScript** for fast dev builds and type safety
- **React Router** for client-side routing, with a `ProtectedRoute` wrapper guarding authenticated pages
- **AuthContext** holds the current user and JWT token in memory + `localStorage`, exposing `login`, `register`, and `logout`
- **Axios instance** (`services/api.ts`) automatically attaches the JWT to every request and redirects to `/login` on a 401 response
- **Tailwind CSS** for styling — no component library dependency, easy to restyle

## Backend

- **Spring Boot 3 / Java 17**
- **Spring Security + JWT** — stateless authentication, no server-side sessions. `JwtAuthFilter` runs once per request, validates the token, and populates the `SecurityContext`
- **Spring Data JPA** — repository interfaces for `User` and `Task`, backed by H2 (local dev) or Postgres (Docker/production)
- **Layered structure**: `controller` → `service` → `repository`, with `dto` records isolating the API contract from JPA entities
- **Global exception handler** returns consistent JSON error bodies for validation failures, auth failures, and unexpected errors
- **OpenAPI/Swagger** auto-generates interactive API docs at `/swagger-ui.html`

## Authentication flow

1. User registers or logs in via `POST /api/auth/register` or `/api/auth/login`
2. Backend verifies credentials (or creates the user), issues a signed JWT
3. Frontend stores the token and attaches it as `Authorization: Bearer <token>` on subsequent requests
4. `JwtAuthFilter` validates the token on each request and sets the authenticated principal
5. Controllers use `Authentication.getName()` to scope data to the current user (see `TaskController`)

## Why this stack

- **Spring Boot** is a mature, well-documented choice for a typed, testable backend with a huge ecosystem (security, data access, observability)
- **React + Vite** gives fast iteration and a minimal, unopinionated frontend that's easy to extend
- **JWT** keeps the backend stateless, which simplifies horizontal scaling and avoids sticky sessions
- **Docker Compose** ties it all together for a one-command local environment that mirrors production topology
