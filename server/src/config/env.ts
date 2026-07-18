import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  CLIENT_URL: z.url(),
  PORT: z.coerce.number().default(5000),
  NODE_ENV: z.enum(["dev", "prod", "test"]),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("Invalid environment variables");
  console.error(parsedEnv.error.format());

  process.exit(1);
}

export const env = parsedEnv.data;