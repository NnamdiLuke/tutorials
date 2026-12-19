import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateTodoPayload, UpdateTodoPayload } from "../schemas/todo.schema";
import { todoService } from "../services/todo.service";

export const todoKeys = {
  all: ["todos"] as const,
  detail: (id: number) => ["todos", id] as const,
};

export function todosQueryOptions() {
  return queryOptions({
    queryKey: todoKeys.all,
    queryFn: () => todoService.getAll(),
  });
}

export function todoQueryOptions(id: number) {
  return queryOptions({
    queryKey: todoKeys.detail(id),
    queryFn: () => todoService.getById(id),
    enabled: Number.isFinite(id),
  });
}

export function useTodos() {
  return useQuery(todosQueryOptions());
}

export function useTodo(id: number) {
  return useQuery(todoQueryOptions(id));
}

function useInvalidateTodos() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: todoKeys.all });
}

export function useCreateTodo() {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: (payload: CreateTodoPayload) => todoService.create(payload),
    onSuccess: invalidateTodos,
  });
}

export function useUpdateTodo() {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateTodoPayload }) =>
      todoService.update(id, payload),
    onSuccess: invalidateTodos,
  });
}

export function useDeleteTodo() {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: (id: number) => todoService.delete(id),
    onSuccess: invalidateTodos,
  });
}
