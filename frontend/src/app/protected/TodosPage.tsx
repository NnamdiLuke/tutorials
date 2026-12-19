import PageHeader from "../../components/ui/PageHeader";
import TodoList from "../../features/todos/TodoList";

export default function TodosPage() {
  return (
    <section className="page">
      <PageHeader
        eyebrow="Workspace"
        title="Todos"
        description="Create, complete, and manage your tasks."
      />

      <div className="content-grid">
        <TodoList />
      </div>
    </section>
  );
}
