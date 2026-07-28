# SpringReact Backend

Spring Boot 3 REST API with JWT authentication, a sample CRUD module (Tasks), and auto-generated OpenAPI docs.

## Run locally (no Docker)

Uses an in-memory H2 database — zero setup required.

```bash
./mvnw spring-boot:run
```

API available at `http://localhost:8080`
Swagger UI at `http://localhost:8080/swagger-ui.html`

## Run with Docker

See the root `docker-compose.yml` — this spins up the backend with Postgres.

## Project layout

```
src/main/java/com/springreact/
├── config/       Security, CORS, and OpenAPI configuration
├── controller/   REST controllers
├── service/      Business logic
├── repository/   Spring Data JPA repositories
├── model/        JPA entities
├── dto/          Request/response records
├── exception/    Global exception handling
└── security/     JWT filter, token service, user details
```

## Environment variables (Docker profile)

| Variable | Default | Description |
|---|---|---|
| `POSTGRES_USER` | `springreact` | DB username |
| `POSTGRES_PASSWORD` | `springreact` | DB password |
| `JWT_SECRET` | (dev default) | **Change this in production** |
