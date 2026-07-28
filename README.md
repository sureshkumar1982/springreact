# ⚡ SpringReact

**A production-ready React + Spring Boot starter kit — ship full-stack apps in minutes, not days.**

SpringReact fuses **React** and **Spring Boot** into one clean, ready-to-run full-stack template. No more spending your first weekend wiring up CORS, JWT auth, and Docker configs from scratch — clone it and start building features immediately.

## ✨ What's inside

- 🔐 JWT authentication pre-configured (Spring Security) — register, login, protected routes
- ⚡ Vite + React + TypeScript frontend, styled with Tailwind CSS
- 🐳 One-command Docker Compose setup (frontend + backend + Postgres)
- 📄 Auto-generated API docs (Swagger/OpenAPI) at `/swagger-ui.html`
- ✅ CI pipeline with GitHub Actions (lint, build, test on every PR)
- 🗂️ A working sample CRUD module (Tasks) showing the full pattern end-to-end, ready to rename into your own domain
- 🧱 Clean, layered project structure on both frontend and backend

## Quick start

### Option 1 — Docker (recommended, zero setup)

```bash
git clone https://github.com/your-username/springreact.git
cd springreact
docker-compose up
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:8080/api](http://localhost:8080/api)
- Swagger docs: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

### Option 2 — Run services separately (local dev, hot reload)

**Backend** (uses in-memory H2, no DB setup required):
```bash
cd backend
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) — API calls are proxied to `localhost:8080` automatically.

## Project structure

```
springreact/
├── frontend/          React + Vite + TypeScript app
├── backend/            Spring Boot REST API
├── docs/               Architecture and API documentation
├── .github/            CI workflows and issue templates
├── docker-compose.yml  Full-stack local environment
└── LICENSE             MIT
```

See [`docs/architecture.md`](docs/architecture.md) for a deeper look at how the pieces fit together, and [`docs/api.md`](docs/api.md) for the full API reference.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, React Router, Axios |
| Backend | Spring Boot 3, Java 17, Spring Security, Spring Data JPA |
| Auth | JWT (stateless) |
| Database | PostgreSQL (Docker) / H2 (local dev) |
| Docs | Springdoc OpenAPI / Swagger UI |
| CI | GitHub Actions |

## Roadmap ideas

- [ ] Role-based authorization example (admin vs. user routes)
- [ ] Refresh token support
- [ ] Email verification flow
- [ ] Pagination example on the Tasks module
- [ ] Dark mode toggle

Have an idea? Open an issue — contributions welcome.

## Contributing

Contributions are very welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) to get started, and check out issues labeled `good first issue`.

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).

## License

MIT — see [LICENSE](LICENSE). Use it for personal projects, startups, or production apps, no strings attached.

---

If SpringReact saves you a weekend of boilerplate, consider giving it a ⭐ — it helps others find it.
