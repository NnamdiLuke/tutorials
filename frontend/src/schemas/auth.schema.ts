import { z } from "zod";

/**
 * Zod schemas mirror the backend's auth/user contracts.
 * Response parsing validates data at runtime and provides TS types via z.infer.
 */

export const loginCredentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const registerPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(128),
});

export const userSchema = z.object({
  id: z.number().int(),
  email: z.string().email(),
  role: z.enum(["user", "superuser"]),
  created_at: z.string(),
});

export const usersSchema = z.array(userSchema);

export const tokenSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;
export type RegisterPayload = z.infer<typeof registerPayloadSchema>;
export type User = z.infer<typeof userSchema>;
export type TokenResponse = z.infer<typeof tokenSchema>;
