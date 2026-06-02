import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Main schema entry point
  schema: "prisma/schema.prisma",
  // Migration output and seed script
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  // Database URL — loaded from .env via dotenv/config above
  datasource: {
    url: env("DATABASE_URL"),
  },
});
