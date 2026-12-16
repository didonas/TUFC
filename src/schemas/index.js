import { z } from "zod";

export const navigationItemSchema = z.object({
  label: z.string().min(1, "Navigation label is required"),
  href: z.string().startsWith("/", "Navigation route must start with '/'"),
  description: z.string().min(1).optional(),
});

export const navigationConfigSchema = z.array(navigationItemSchema).min(1);

export const siteConfigSchema = z.object({
  name: z.string().min(1, "Site name is required"),
  shortName: z.string().min(1, "Short name is required"),
  description: z.string().min(1, "Site description is required"),
  url: z.url("Site URL must be a valid URL"),
});

export const redisConfigSchema = z.object({
  url: z
    .string()
    .min(1, "REDIS_URL is required")
    .refine(
      (value) => value.startsWith("redis://") || value.startsWith("rediss://"),
      "REDIS_URL must start with redis:// or rediss://",
    ),
});

export const postgresConfigSchema = z
  .object({
    connectionString: z
      .string()
      .refine(
        (value) => value.startsWith("postgres://") || value.startsWith("postgresql://"),
        "DATABASE_URL must start with postgres:// or postgresql://",
      )
      .optional(),
    host: z.string().min(1).optional(),
    port: z.coerce.number().int().min(1).max(65535).optional(),
    database: z.string().min(1).optional(),
    user: z.string().min(1).optional(),
    password: z.string().optional(),
  })
  .refine(
    (data) => Boolean(data.connectionString) || Boolean(data.host && data.database && data.user),
    "Provide DATABASE_URL or POSTGRES_HOST, POSTGRES_DB, and POSTGRES_USER",
  );

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3032"),
  REDIS_URL: redisConfigSchema.shape.url.default("redis://localhost:6379"),
  DATABASE_URL: z
    .string()
    .refine(
      (value) => value.startsWith("postgres://") || value.startsWith("postgresql://"),
      "DATABASE_URL must start with postgres:// or postgresql://",
    )
    .optional(),
  POSTGRES_HOST: z.string().min(1).default("localhost"),
  POSTGRES_PORT: z.coerce.number().int().min(1).max(65535).default(5432),
  POSTGRES_DB: z.string().min(1).default("unitedfc"),
  POSTGRES_USER: z.string().min(1).default("unitedfc"),
  POSTGRES_PASSWORD: z.string().default(""),
});
