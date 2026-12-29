# Mugivies API

Express API written in TypeScript.

## Development

From this directory, install dependencies with `pnpm install`, then run:

```sh
pnpm dev
```

The server listens on port `4000` by default. Set `PORT` to change it.

## Build and run

```sh
pnpm build
pnpm start
```

The health endpoint is `GET /api/health` and returns `{"status":"ok"}`.

## Structure

```text
src/
  app.ts
  server.ts
  routes/
    health.routes.ts
```
