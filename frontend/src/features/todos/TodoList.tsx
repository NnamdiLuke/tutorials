import { useState } from "react";
import { getErrorMessage } from "../../api/axios";
import { useCreateTodo, useDeleteTodo, useTodos, useUpdateTodo } from "../../queries/todo.queries";

/**
 * Todo list with create, toggle-complete, and delete.
 */
export default function TodoList() {
  const [title, setTitle] = useState("");

  const todosQuery = useTodos();
  const addTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  const error = todosQuery.error ?? addTodo.error ?? updateTodo.error ?? deleteTodo.error;

  return (
    <div className="card panel">
      <div className="panel-header">
        <div>
          <h2>My todos</h2>
          <p className="hint">Track what you need to get done.</p>
        </div>
      </div>

      <form
        className="todo-form"
        onSubmit={(event) => {
          event.preventDefault();
          const cleanTitle = title.trim();
          if (!cleanTitle) return;
          addTodo.mutate({ title: cleanTitle });
          setTitle("");
        }}
      >
        <label className="field">
          New todo
          <div className="input-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Learn TanStack Query"
            />
            <button type="submit" className="btn btn-primary" disabled={addTodo.isPending}>
              {addTodo.isPending ? "Adding..." : "Add todo"}
            </button>
          </div>
        </label>
      </form>

      {todosQuery.isPending && <p className="hint">Loading todos...</p>}

      {todosQuery.data && todosQuery.data.length > 0 && (
        <ul className="todo-list">
          {todosQuery.data.map((todo) => (
            <li key={todo.id} className={todo.completed ? "todo-item done" : "todo-item"}>
              <input
                type="checkbox"
                checked={todo.completed}
                disabled={updateTodo.isPending}
                onChange={(e) =>
                  updateTodo.mutate({
                    id: todo.id,
                    payload: { completed: e.target.checked },
                  })
                }
                aria-label={`Mark ${todo.title} complete`}
              />
              <span className="todo-title">{todo.title}</span>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                disabled={deleteTodo.isPending}
                onClick={() => deleteTodo.mutate(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {todosQuery.data?.length === 0 && (
        <div className="empty-state compact">
          <p className="hint">No todos yet — add your first one.</p>
        </div>
      )}

      {error && (
        <p className="error" role="alert">
          {getErrorMessage(error)}
        </p>
      )}
    </div>
  );
}
