// app/config/validateEnv.js
const { z } = require("zod");

const envSchema = z.object({
  PORT: z.string().default("5000"),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  MONGODB_URL: z.string().min(1, "MongoDB URL is required"),
  FRONTEND_URL: z.string().optional(),
});

const env = envSchema.parse(process.env);

module.exports = { env };