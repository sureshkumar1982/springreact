# API Reference

Base URL (local): `http://localhost:8080/api`

Full interactive documentation is auto-generated at `http://localhost:8080/swagger-ui.html` once the backend is running.

## Authentication

### `POST /api/auth/register`

Create a new account.

**Request body**
```json
{
  "email": "jane@example.com",
  "password": "at-least-6-chars",
  "fullName": "Jane Doe"
}
```

**Response `201 Created`**
```json
{
  "token": "eyJhbGciOi...",
  "email": "jane@example.com",
  "fullName": "Jane Doe",
  "role": "USER"
}
```

### `POST /api/auth/login`

**Request body**
```json
{
  "email": "jane@example.com",
  "password": "at-least-6-chars"
}
```

**Response `200 OK`** — same shape as register.

All subsequent requests must include the token:
```
Authorization: Bearer <token>
```

## Tasks (sample CRUD module)

All endpoints below require a valid `Authorization` header and only operate on the authenticated user's own tasks.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | List the current user's tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/{id}` | Update a task |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

**Task object**
```json
{
  "id": 1,
  "title": "Ship the release",
  "description": "Tag v0.1.0 and publish",
  "completed": false
}
```

**Create/update request body**
```json
{
  "title": "Ship the release",
  "description": "Tag v0.1.0 and publish",
  "completed": false
}
```

## Error format

All errors return a consistent JSON shape:

```json
{
  "timestamp": "2026-07-28T10:15:30Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "fieldErrors": {
    "email": "must be a well-formed email address"
  }
}
```
