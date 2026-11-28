// Generates prisma/postgres/schema.prisma (production, PostgreSQL) from
// prisma/schema.prisma (development, SQLite), so the models never drift apart.
// Run automatically by `npm run vercel-build` and `npm run db:pg:schema`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const source = readFileSync("prisma/schema.prisma", "utf8");

const datasource = `datasource db {
  provider  = "postgresql"
  // Pooled connection for the running site (Neon "pooled" / Supabase port 6543).
  url       = env("DATABASE_URL")
  // Direct connection for migrations (Neon "direct" / Supabase port 5432).
  directUrl = env("DIRECT_URL")
}`;

const replaced = source.replace(/datasource db \{[\s\S]*?\n\}/, datasource);
if (replaced === source) {
  throw new Error("Could not find the datasource block in prisma/schema.prisma");
}

const header = `// GENERATED from prisma/schema.prisma by scripts/make-postgres-schema.mjs.
// Do not edit: change prisma/schema.prisma and re-run \`npm run db:pg:schema\`.

`;

mkdirSync("prisma/postgres", { recursive: true });
writeFileSync("prisma/postgres/schema.prisma", header + replaced.replace(/^\/\/.*\n(\/\/.*\n)*\n?/, ""));
console.log("Wrote prisma/postgres/schema.prisma");
