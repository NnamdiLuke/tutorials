import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import TodoList from "../../features/todos/TodoList";
import { useTodos } from "../../queries/todo.queries";

export default function DashboardPage() {
  const todosQuery = useTodos();

  const todos = todosQuery.data ?? [];
  const completed = todos.filter((todo) => todo.completed).length;
  const active = todos.length - completed;
  const value = (count: number) => (todosQuery.data ? count : "—");

  return (
    <section className="page">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A quick overview of your tasks."
      />

      <div className="stats-grid">
        <StatCard label="Total todos" value={value(todos.length)} />
        <StatCard label="In progress" value={value(active)} tone="accent" />
        <StatCard label="Completed" value={value(completed)} tone="success" />
      </div>

      <div className="content-grid">
        <TodoList />
      </div>
    </section>
  );
}
