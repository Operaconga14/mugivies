# Mugivies API Implementation Plan

This plan turns the current Express 5 + TypeScript starter into a secure API.
It assumes PostgreSQL and Prisma, Better Auth for authentication, and a
text-based music/lyrics composer. Keep optional services (Redis, queues, email,
file storage, and realtime notifications) out until a feature needs them.

## 1. Target structure

Grow `src/` by feature, keeping shared HTTP and infrastructure concerns separate:

```text
src/
  app.ts
  server.ts
  config/
    env.ts
  db/
    prisma.ts
  auth/
    auth.ts
    auth.middleware.ts
    permissions.ts
  middleware/
    error-handler.ts
    not-found.ts
    request-id.ts
  routes/
    index.ts
    health.routes.ts
  modules/
    users/
      users.routes.ts
      users.service.ts
      users.schemas.ts
    compositions/
      compositions.routes.ts
      compositions.controller.ts
      compositions.service.ts
      compositions.schemas.ts
  utils/
    http-errors.ts
prisma/
  schema.prisma
  migrations/
tests/
  ...
```

Keep routers thin: routes declare URL, middleware, and controller; controllers
translate HTTP input/output; services implement business rules; Prisma access
stays behind services. Put schemas beside the feature they validate. Do not add
empty folders or optional infrastructure before it is used.

## 2. Implement in dependency order

### Step 1 — Establish configuration and errors

- Add a typed environment loader in `src/config/env.ts`. Validate required
  values at startup (database URL, Better Auth secret and URL, and allowed
  frontend origins); fail fast with a clear error if configuration is invalid.
- Keep secrets server-side in ignored local environment files and deployment
  secret storage. Commit only a placeholder `.env.example`; never commit real
  credentials.
- Add a consistent JSON error format and centralized Express error handler.
  Map known validation, authentication, authorization, not-found, conflict,
  and rate-limit errors to appropriate HTTP statuses. Do not expose stack traces
  or internal details in production.
- Add a not-found handler after all routes.

### Step 2 — Set up persistence

- Configure PostgreSQL and Prisma; define the initial schema and generate
  migrations rather than editing a production database manually.
- Add `src/db/prisma.ts` for the shared Prisma client and a clean shutdown path
  when the server receives termination signals.
- Start with the user/session/account models required by Better Auth and a
  composition model with an owner/user relation. Add fields only for product
  requirements (for example title, style, key, tempo, time signature, and
  structured sections/lyrics).
- Use migrations locally and in deployment. Do not run schema push as the
  production migration strategy.

### Step 3 — Configure authentication

- Configure Better Auth in `src/auth/auth.ts`, using the Prisma adapter and the
  documented Express integration for this installed Better Auth version.
- Set the auth base URL, a strong secret, and an explicit list of trusted
  frontend origins. Mount Better Auth's handler at its documented API path
  before the application's catch-all/error handlers.
- Use secure, HTTP-only session cookies in production, with `Secure` enabled
  behind HTTPS and a deliberate `SameSite` policy compatible with the deployed
  frontend/API domain arrangement. Do not put session tokens in local storage.
- Add `src/auth/auth.middleware.ts` to resolve the current session through
  Better Auth and attach a typed user/session to the request. Provide separate
  required-auth and optional-auth middleware. Return `401` when a route requires
  a session and none is present.
- Use Better Auth's supported sign-up/sign-in/session APIs; do not implement
  password storage, hashing, or token verification independently.

### Step 4 — Define roles and authorization guards

- Choose a small initial role set (for example `user` and `admin`) and make
  ordinary sign-up assign the least-privileged role. Only trusted server-side
  code may grant or change privileged roles.
- Configure Better Auth's admin/role support for global administrative actions.
  Keep application-specific permission checks in `src/auth/permissions.ts`;
  avoid duplicating role logic across route files.
- Add reusable guards such as `requireRole(...)` or `requirePermission(...)`.
  Authentication answers “who is signed in?”; authorization answers “may this
  user perform this action?” Return `403` for an authenticated user lacking
  permission.
- For personal resources such as compositions, check ownership in the service
  or in a reusable resource guard, not only in the UI. Admin access should be
  explicit. Never trust a submitted `userId` as proof of ownership.
- Keep permissions action-oriented (for example `composition:create`,
  `composition:read`, `composition:update`, `composition:delete`) so they can
  evolve beyond simple role checks if needed.

### Step 5 — Build the HTTP middleware pipeline

Refactor `src/app.ts` into a predictable order:

1. Request ID / correlation context.
2. Security headers (`helmet`).
3. CORS with explicit frontend origin allowlist and `credentials: true` if
   cookie-based auth is used; allow only required methods and headers. Never
   combine credentialed requests with wildcard origins.
4. Body parsers with sensible size limits.
5. Request logging with secrets, cookies, passwords, and authorization headers
   redacted.
6. Global rate limit for API traffic, plus stricter limits for sign-in,
   sign-up, password recovery, and expensive composer endpoints.
7. Better Auth handler and application routers.
8. Not-found handler.
9. Central error handler.

If deployed behind a reverse proxy, configure Express `trust proxy` only for
the known proxy topology; incorrect proxy trust can make client-IP-based
rate-limits unreliable. Begin with an in-memory rate-limit store for a
single-instance deployment. Use a shared Redis store before running multiple
instances so limits are consistent.

### Step 6 — Add validated feature routes

- Add a versioning convention before the public API grows (for example
  `/api/v1`). Keep the health endpoint available for deployment checks.
- Validate route params, query strings, and request bodies with Zod schemas
  before controller/service work. Reject invalid data with a consistent `400`
  response; do not use unchecked request-body casts.
- Create composition endpoints incrementally: create, list the current user's
  records, fetch one owned record, update an owned record, and delete an owned
  record. Derive the owner from the authenticated session.
- Validate composer output against the same structured schema used for saved
  compositions. Treat provider output as untrusted input.
- Apply authentication and authorization at each route. Public health/auth
  routes should be exceptions by design, not accidental omissions.

### Step 7 — Test the security boundaries

Add focused tests as the corresponding features are implemented:

- Authenticated and unauthenticated requests (`401`).
- Authenticated user with insufficient role (`403`).
- A user cannot read, update, or delete another user's composition.
- Invalid body/params are rejected before service/database work.
- CORS allows configured origins and rejects unconfigured origins; verify
  credentialed responses do not use `*`.
- Rate limits apply to sensitive and expensive endpoints.
- Central error handling returns safe production responses.

Use an isolated test database or mocked service boundary; do not run tests
against production data. Add a typecheck/build command to the normal validation
workflow and run the focused tests for each feature.

### Step 8 — Deploy and operate safely

- Run migrations as a controlled deployment step; run the compiled server as a
  non-root process behind HTTPS.
- Set the exact production frontend origin(s), auth URL, database connection,
  and auth secret through the deployment environment.
- Add readiness/liveness checks and structured logs with request IDs. Never log
  credentials, session cookies, tokens, or provider keys.
- Add Redis only when shared rate limiting, caching, or background jobs are
  required. Add a queue for slow/retryable work (such as long-running
  composition generation) rather than holding an HTTP request open. Add storage,
  email, or realtime services only for a defined product feature.

## 3. Suggested first milestone

1. Environment validation, error handling, and Prisma/PostgreSQL migration.
2. Better Auth configuration and session middleware.
3. `user` / `admin` authorization helpers and ownership checks.
4. Helmet, explicit CORS, and global plus auth-specific rate limits.
5. Validated, authenticated composition CRUD endpoints.
6. Focused tests for auth, role checks, ownership, validation, CORS, and limits.

Finish and verify each milestone before adding optional services or expanding
the role/permission model.
