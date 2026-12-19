import { z } from "zod";

/**
 * Zod schemas mirror the backend's todo contracts.
 */

export const todoSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  completed: z.boolean(),
  owner_id: z.number().int(),
  created_at: z.string(),
});

export const todosSchema = z.array(todoSchema);

export const createTodoSchema = z.object({
  title: z.string().min(1).max(255),
});

export const updateTodoSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  completed: z.boolean().optional(),
});

export type Todo = z.infer<typeof todoSchema>;
export type CreateTodoPayload = z.infer<typeof createTodoSchema>;
export type UpdateTodoPayload = z.infer<typeof updateTodoSchema>;
