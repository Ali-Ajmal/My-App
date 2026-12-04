# Todo App — React + Express + MongoDB Atlas

A small, full-stack todo application organised the way a production project usually is:
a layered REST API and a React client in one repository.

## Tech stack

| Layer    | Tech                                                        |
| -------- | ----------------------------------------------------------- |
| Client   | React 19, Vite                                              |
| API      | Node.js 20+, Express 5, Zod (validation)                    |
| Database | MongoDB Atlas via Mongoose                                  |
| Security | Helmet, CORS allow-list, rate limiting, JSON body size cap  |

## Project structure

```
My-App/
├── client/                      # React frontend (Vite)
│   ├── src/
│   │   ├── api/                 # HTTP layer: fetch wrapper + todo endpoints
│   │   ├── components/          # Presentational UI components
│   │   ├── hooks/               # useTodos: state + data fetching logic
│   │   ├── styles/              # Global CSS
│   │   ├── App.jsx              # Page composition
│   │   └── main.jsx             # Entry point
│   └── vite.config.js           # Dev server + /api proxy to the backend
│
└── server/                      # Express REST API
    └── src/
        ├── config/              # Env loading/validation, DB connection
        ├── models/              # Mongoose schemas
        ├── validators/          # Zod request schemas
        ├── middleware/          # validate, notFound, errorHandler
        ├── services/            # Business logic + DB access
        ├── controllers/         # HTTP in/out: read request, call service, send response
        ├── routes/              # URL → middleware → controller wiring
        ├── utils/               # ApiError, asyncHandler
        ├── app.js               # Express app (middleware stack) — no network I/O
        └── server.js            # Boot: connect DB, listen, graceful shutdown
```

**Request flow:** `route → validate (zod) → controller → service → model → MongoDB`.
Errors from any layer go to the central `errorHandler`, which returns a consistent JSON shape.

## Getting started

### 1. MongoDB Atlas

1. Create a free cluster at <https://cloud.mongodb.com>.
2. **Database Access** → add a database user.
3. **Network Access** → add your IP (or `0.0.0.0/0` for development only).
4. **Connect → Drivers** → copy the connection string.

### 2. Server

```bash
cd server
cp .env.example .env      # then paste your Atlas URI into MONGODB_URI
npm install
npm run dev               # http://localhost:5000
```

### 3. Client

```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

In development, Vite proxies `/api` to `http://localhost:5000`, so no CORS setup is needed locally.

## API

Base URL: `/api/v1`

| Method | Endpoint           | Description                                         |
| ------ | ------------------ | --------------------------------------------------- |
| GET    | `/health`          | Service + DB status                                 |
| GET    | `/todos`           | List. Query: `status=all\|active\|completed`, `search`, `page`, `limit` |
| POST   | `/todos`           | Create. Body: `title`, `description?`, `priority?`, `dueDate?` |
| GET    | `/todos/:id`       | Get one                                             |
| PATCH  | `/todos/:id`       | Partial update                                      |
| DELETE | `/todos/:id`       | Delete one                                          |
| DELETE | `/todos/completed` | Delete all completed                                |

Successful responses: `{ "success": true, "data": ..., "meta"?: ... }`
Errors: `{ "success": false, "error": { "message": "...", "details"?: [...] } }`
