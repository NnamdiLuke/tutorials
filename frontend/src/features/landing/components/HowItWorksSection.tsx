import { CheckCircle2, ListTodo, UserPlus } from "lucide-react";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Get started with a simple registration process.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Organize Your Tasks",
    description: "Add tasks, set priorities and manage your schedule.",
    icon: ListTodo,
  },
  {
    number: "03",
    title: "Get Things Done",
    description: "Track your progress and complete your goals.",
    icon: CheckCircle2,
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="landing-section landing-how-it-works">
      <div className="landing-container">
        <SectionHeading
          eyebrow="How it works"
          title="From busy to focused in three steps"
          description="No complicated setup. Just a clear path from your to-do list to real progress."
        />

        <ol className="landing-steps">
          {STEPS.map(({ number, title, description, icon: Icon }) => (
            <li key={number} className="landing-step">
              <div className="landing-step-top">
                <span className="landing-step-number">{number}</span>
                <span className="landing-step-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
