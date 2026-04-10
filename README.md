# tt-cc

A transaction tracker with a React frontend and an Express backend.

## Structure

```
tt-cc/          # React + TypeScript frontend
tt-cc-backend/  # Express REST API backend
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/installation)

## Getting started

### Backend (tt-cc-backend)

Install dependencies:

```bash
cd tt-cc-backend
pnpm install
```

Start the server:

```bash
node app.js
```

The API will be available at `http://localhost:3000`.

### Frontend (tt-cc)

Install dependencies:

```bash
cd tt-cc
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`.

> **Note:** Start the backend before the frontend, the app expects the API at `http://localhost:3000`.

## API endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/transactions` | List all transactions |
| `POST` | `/transaction/:id` | Create a transaction |

## Frontend commands

| Command | Description |
|---|---|
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

## Testing

Run the backend tests from `tt-cc-backend/`:

```bash
npm test
```

Tests use Node's built-in test runner, no extra dependencies required.
