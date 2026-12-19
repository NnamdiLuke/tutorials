import {
  Flag,
  FolderKanban,
  ListTodo,
  MonitorSmartphone,
  TrendingUp,
  Workflow,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const FEATURES = [
  {
    title: "Task Management",
    description: "Create, edit, organize and complete tasks with ease.",
    icon: ListTodo,
    tone: "indigo",
  },
  {
    title: "Stay Organized",
    description: "Keep your daily responsibilities organized in one place.",
    icon: FolderKanban,
    tone: "blue",
  },
  {
    title: "Track Progress",
    description: "Monitor completed tasks and understand your productivity.",
    icon: TrendingUp,
    tone: "green",
  },
  {
    title: "Priority Management",
    description: "Focus on important tasks and avoid unnecessary distractions.",
    icon: Flag,
    tone: "amber",
  },
  {
    title: "Simple Workflow",
    description: "Enjoy a clean interface that makes managing tasks effortless.",
    icon: Workflow,
    tone: "violet",
  },
  {
    title: "Access Anywhere",
    description: "Use a responsive experience across desktop, tablet and mobile.",
    icon: MonitorSmartphone,
    tone: "teal",
  },
] as const;

export default function FeaturesSection() {
  return (
    <section id="features" className="landing-section landing-features">
      <div className="landing-container">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to stay in flow"
          description="Simple, powerful tools designed to keep you organized without getting in your way."
        />

        <div className="landing-feature-grid">
          {FEATURES.map(({ title, description, icon: Icon, tone }) => (
            <article key={title} className="landing-feature-card">
              <span className={`landing-feature-icon tone-${tone}`} aria-hidden="true">
                <Icon size={21} strokeWidth={2} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
