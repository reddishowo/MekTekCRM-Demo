import "dotenv/config";
import { defineConfig } from "prisma/config";

const datasourceUrl =
  process.env.DATABASE_URL ||
  "postgresql://demo:demo@localhost:5432/mektek_crm_demo?schema=public";

export default defineConfig({
  datasource: {
    url: datasourceUrl,
  },
  migrations: {
    seed: "npx tsx prisma/seeds/seed.ts",
  },
});
