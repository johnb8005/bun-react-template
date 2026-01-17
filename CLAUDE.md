# Development Instructions for Claude Code

Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Bun automatically loads .env, so don't use dotenv.

## APIs

- `Bun.serve()` supports WebSockets, HTTPS, and routes. Don't use `express`.
- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `Bun.sql` for Postgres. Don't use `pg` or `postgres.js`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

## Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

## Frontend

This template uses HTML imports with `Bun.serve()`. The frontend is built with:
- React 18 with TypeScript
- Tailwind CSS for styling
- Shadcn UI for components
- WebSocket support for real-time features

Server bundles and serves the client automatically with hot reload in development.

## Project Structure

- `src/server.tsx` - Bun server with API routes and WebSocket support
- `src/client.tsx` - Client entry point
- `src/App.tsx` - Main React application
- `src/components/ui/` - Shadcn UI components
- `src/lib/utils.ts` - Utility functions
- `src/styles/globals.css` - Global styles

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.md`.
