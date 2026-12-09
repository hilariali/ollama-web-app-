# Ollama Web App

A React and Node.js web application for chatting with locally hosted Ollama models. The browser client uses an Express API server, which forwards requests to Ollama running at `http://localhost:11434` by default.

## Features

- Lists the models available from Ollama.
- Sends multi-message chat requests to a selected Ollama model.
- Displays user and assistant messages with timestamps.
- Provides a chat-clear action and loading and error states.
- Exposes API endpoints for chat, text generation, model listing, and health checks.
- Uses a Vite development server with an `/api` proxy to the backend.

## Technology stack

- React 18 with TypeScript
- Vite 5 and `@vitejs/plugin-react`
- Node.js with Express 4 and TypeScript
- Axios for client-to-server and server-to-Ollama requests
- `ts-node-dev` for backend development
- Vitest is declared in the client package, but no test files are included in this repository.

## Requirements

- Node.js 18 or later for the server package.
- npm.
- Ollama running locally at `http://localhost:11434` with at least one usable model installed.

## Run locally

Install dependencies in both packages:

```bash
cd client
npm install

cd ../server
npm install
```

Start the backend in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

Open the Vite development URL shown by the client process. The repository configures the client for port `3000` and the backend for port `3001`. The client proxies `/api` requests to `http://localhost:3001`.

For a compiled backend, run `npm run build` in `server`, then run `npm start` there. The client provides `npm run build` and `npm run preview` scripts for a production build and local preview.

## API routes

The Express server mounts these routes under `/api`:

- `POST /api/chat` — send a chat request.
- `POST /api/generate` — generate text from a prompt.
- `GET /api/models` — list Ollama models.
- `GET /api/health` — check whether Ollama is reachable.
- `POST /api/message` — legacy alias for the chat handler.

The server also exposes `GET /health` as a server process health check.

## Current limitations

- The application uses non-streaming Ollama responses, so tokens are not displayed incrementally.
- The Ollama URL is hard-coded to `http://localhost:11434` in the server service; no environment variable is implemented for changing it.
- Chat history is held in browser memory and is lost on refresh.
- Authentication, authorization, rate limiting, and persistent storage are not implemented.
- The frontend uses the Vite development proxy for `/api`; no production reverse-proxy or deployment configuration is included.
- The repository includes legacy and test components that are not mounted by the active application.
- The checked-in `start.sh` script contains a machine-specific macOS path and is not portable as written.

## Security

Use this application only on a trusted local network unless you add authentication and a properly configured reverse proxy or VPN. The backend defaults to host `0.0.0.0`, and its active Express CORS configuration accepts requests from any origin. The `launch_public.sh` script explicitly sets `HOST=0.0.0.0` and `CORS_ORIGIN=*`, which allows network access without authentication.

Do not expose ports `3000` or `3001` directly to the public internet. Restrict the bind address and CORS policy before sharing the service, and stop the development processes when they are no longer needed. The repository's `.gitignore` excludes environment files, logs, dependencies, and build output; keep secrets and runtime logs out of commits.

## License

No license file is included in this repository.
