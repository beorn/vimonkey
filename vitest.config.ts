import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts", "examples/**/*.spec.ts"],
    exclude: ["**/node_modules/**", "**/dist/**"],
    // Shared fleet host cap: an uncapped standalone run spawns 31 workers (#44009); CLI --maxWorkers still wins.
    maxWorkers: 2,
  },
})
