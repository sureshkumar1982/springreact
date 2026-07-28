# Contributing to SpringReact

Thanks for your interest in contributing! This guide will help you get set up.

## Getting started

1. **Fork** the repository and clone your fork
2. Create a branch for your change:
   ```bash
   git checkout -b feature/short-description
   ```
3. Set up the project locally — see the [Quick Start](README.md#quick-start) in the main README

## Local development

**Fastest way (Docker):**
```bash
docker-compose up
```

**Or run each service separately:**
```bash
# Backend (uses in-memory H2, no setup needed)
cd backend && ./mvnw spring-boot:run

# Frontend
cd frontend && npm install && npm run dev
```

## Making changes

- Keep pull requests focused — one feature or fix per PR
- Follow the existing code style (the CI lint/build checks will catch most issues)
- Add or update tests where it makes sense
- Update documentation (`README.md`, `docs/`) if your change affects setup, API contracts, or architecture

## Commit messages

Use clear, descriptive commit messages. Conventional Commits style is encouraged but not required:
```
feat: add task filtering by completion status
fix: correct JWT expiration handling
docs: update API reference for tasks endpoint
```

## Submitting a pull request

1. Push your branch and open a PR against `main`
2. Fill in the PR description: what changed and why
3. Link any related issues
4. Make sure CI passes (backend and frontend workflows run automatically)
5. Be responsive to review feedback — it's a normal part of the process, not a rejection

## Reporting bugs / requesting features

Please use the issue templates under `.github/ISSUE_TEMPLATE/` so we have the context we need to help.

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). Be respectful and constructive.

---

Not sure where to start? Look for issues labeled `good first issue` or `help wanted`.
