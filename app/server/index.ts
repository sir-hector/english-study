import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { existsSync } from "node:fs";
import { relative, resolve } from "node:path";
import { createApp } from "./api.ts";
import { APP_ROOT, openDb } from "./db/client.ts";

const port = Number(process.env.API_PORT ?? 4380);
const db = openDb();
const app = new Hono();
app.route("/", createApp(db));

// In production (`npm start` after `npm run build`) the API also serves the built client.
const dist = resolve(APP_ROOT, "dist");
if (process.env.NODE_ENV === "production" && existsSync(dist)) {
  const root = relative(process.cwd(), dist) || ".";
  app.use("*", serveStatic({ root }));
  app.get("/api/*", (c) => c.json({ error: "Not found" }, 404));
  app.get("/assets/*", (c) => c.text("Not found", 404));
  app.get("*", serveStatic({ root, path: "index.html" }));
}

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});

const shutdown = () => {
  db.$client.close();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
