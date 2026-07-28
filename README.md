# springreact
⚡ A production-ready React + Spring Boot starter kit — ship full-stack apps in minutes, not days.

springreact/
├── frontend/                  # React app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/          # API calls (axios/fetch wrappers)
│   │   ├── context/           # auth context, etc.
│   │   ├── types/              # TypeScript types
│   │   └── App.tsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                   # Spring Boot app
│   ├── src/main/java/com/springreact/
│   │   ├── config/             # Security, CORS, Swagger config
│   │   ├── controller/         # REST controllers
│   │   ├── service/
│   │   ├── repository/         # Spring Data JPA
│   │   ├── model/ (or entity/)
│   │   ├── dto/
│   │   ├── exception/          # global exception handler
│   │   └── security/           # JWT filter, auth logic
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── application-docker.yml
│   ├── pom.xml
│   └── Dockerfile
│
├── docs/
│   ├── architecture.md
│   └── api.md
│
├── .github/
│   ├── workflows/
│   │   ├── frontend-ci.yml
│   │   └── backend-ci.yml
│   └── ISSUE_TEMPLATE/
│
├── docker-compose.yml          # frontend + backend + postgres, one command
├── .gitignore
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── README.md
