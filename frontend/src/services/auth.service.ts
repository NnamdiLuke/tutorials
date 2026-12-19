import { api } from "../api/axios";
import {
  tokenSchema,
  userSchema,
  type LoginCredentials,
  type RegisterPayload,
  type User,
} from "../schemas/auth.schema";

/**
 * The backend expects OAuth2 form fields where `username` is the email.
 */
export async function login(credentials: LoginCredentials): Promise<string> {
  const form = new URLSearchParams();
  form.set("username", credentials.email);
  form.set("password", credentials.password);

  const response = await api.post("/auth/login", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
  return tokenSchema.parse(response.data).access_token;
}

export async function register(payload: RegisterPayload): Promise<User> {
  const response = await api.post("/auth/register", payload);
  return userSchema.parse(response.data);
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get("/auth/me");
  return userSchema.parse(response.data);
}
