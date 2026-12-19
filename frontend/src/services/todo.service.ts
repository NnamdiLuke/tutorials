import { createCrudService } from "../api/crud.factory";
import {
  todoSchema,
  todosSchema,
  type CreateTodoPayload,
  type Todo,
  type UpdateTodoPayload,
} from "../schemas/todo.schema";

export const todoService = createCrudService<Todo, CreateTodoPayload, UpdateTodoPayload>("/todos", {
  item: todoSchema,
  list: todosSchema,
});
