# Prescription IQ

Prescription IQ monorepo: a FastAPI backend (`apps/backend`) and a React/Vite frontend (`apps/frontend`), containerized with Podman.

## Getting started

You only need [Podman](https://podman.io/) with a compose provider. No `.env` file is required.

```
podman compose -f podman-compose.yml up --build
```

| Service | Address |
|---|---|
| Frontend | http://localhost:5020 |
| Backend | http://localhost:8030 (API docs at `/docs`) |
| MySQL | localhost:3308 |

For live reload on the frontend, then open http://localhost:5010:

```
podman compose -f podman-compose.yml -f podman-compose.dev.yml up --build
```

The default passwords are for local use only. To change them, copy `.env.example` to `.env`.

## Features

- Sign up, log in, log out; the session survives a refresh (token in localStorage) and signed-out users are sent to `/login`
- Clear errors for empty fields, wrong credentials, duplicate accounts and login lockout

## Tech stack

**Backend**

- Python 3.14
- [FastAPI](https://fastapi.tiangolo.com/) (`fastapi[standard]`)
- MySQL 8 + SQLAlchemy + Alembic migrations
- JWT auth (PyJWT) with bcrypt password hashing

**Frontend**

- React + Vite, served by `vite preview` in the container

**Tooling**

- Podman / podman-compose

## Project structure
```
.
├── apps/
│   ├── backend/
│   │   └── app/
│   │       ├── Containerfile      # Multi-stage image build
│   │       ├── .containerignore
│   │       ├── main.py            # FastAPI app: / and /health
│   │       ├── requirements.txt
│   │       ├── core/config.py     # Placeholder for settings
│   │       └── routers/           # Empty package, no routes yet
│   └── frontend/
│       ├── .gitignore
│       └── app/
│           ├── Containerfile      # Builds the app, serves it with vite preview
│           ├── .containerignore
│           ├── index.html
│           ├── package.json
│           ├── package-lock.json
│           ├── vite.config.js     # Forwards /api to the backend
│           └── src/main.jsx       # Placeholder page showing backend status
├── podman-compose.yml             # MySQL + backend + frontend on app-net
├── podman-compose.dev.yml         # Adds a frontend with live reload
├── .env.example                   # Optional overrides for the defaults
├── .gitignore
└── README.md
```

