import { api } from "../api/axios";
import { usersSchema, type User } from "../schemas/auth.schema";

/**
 * Superuser-only account listing. The backend exposes only GET /users,
 * so this stays a dedicated service instead of using the CRUD factory.
 */
export async function getAccounts(): Promise<User[]> {
  const response = await api.get("/users");
  return usersSchema.parse(response.data);
}
