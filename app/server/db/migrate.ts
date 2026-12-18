import { openDb } from "./client.ts";

const db = openDb();
console.log("✓ migrations applied");
db.$client.close();
