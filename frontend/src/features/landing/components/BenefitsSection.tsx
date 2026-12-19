import { Brain, CalendarCheck, Check, Focus, Sparkles, TrendingUp } from "lucide-react";
import SectionHeading from "./SectionHeading";

const BENEFITS = [
  {
    title: "Reduce mental clutter",
    description: "Keep every task out of your head and in one trusted, organized place.",
    icon: Brain,
  },
  {
    title: "Stay focused",
    description: "See what matters today so you can give your attention to the right work.",
    icon: Focus,
  },
  {
    title: "Manage daily responsibilities",
    description: "Keep work, personal errands and plans organized side by side.",
    icon: CalendarCheck,
  },
  {
    title: "Build productive habits",
    description: "Turn small daily wins into consistent routines that keep you moving.",
    icon: Sparkles,
  },
  {
    title: "Track personal progress",
    description: "Watch completed tasks add up and stay motivated by your momentum.",
    icon: TrendingUp,
  },
] as const;

const FOCUS_TASKS = [
  { title: "Finish landing page copy", done: true },
  { title: "Review weekly plan", done: true },
  { title: "Prepare tomorrow's priorities", done: false },
] as const;

export default function BenefitsSection() {
  return (
    <section className="landing-section landing-benefits" aria-labelledby="benefits-title">
      <div className="landing-container landing-benefits-grid">
        <div>
          <SectionHeading
            align="left"
            id="benefits-title"
            eyebrow="Benefits"
            title="Less mental noise. More meaningful progress."
            description="TaskFlow gives your day a clear shape so you can spend less energy remembering and more energy doing."
          />

          <ul className="landing-benefit-list">
            {BENEFITS.map(({ title, description, icon: Icon }) => (
              <li key={title} className="landing-benefit-item">
                <span className="landing-benefit-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="landing-benefit-visual" aria-hidden="true">
          <div className="landing-benefit-glow" />
          <div className="landing-benefit-card">
            <div className="landing-benefit-card-head">
              <div>
                <p className="landing-benefit-card-label">Today's focus</p>
                <p className="landing-benefit-card-date">Tuesday, April 14</p>
              </div>
              <span className="landing-benefit-status">On track</span>
            </div>

            <div className="landing-benefit-progress">
              <div className="landing-benefit-progress-copy">
                <span>Daily progress</span>
                <strong>68%</strong>
              </div>
              <div className="landing-benefit-bar">
                <span />
              </div>
            </div>

            <ul className="landing-benefit-tasks">
              {FOCUS_TASKS.map((task) => (
                <li key={task.title} className={task.done ? "done" : ""}>
                  <span className="landing-benefit-check">
                    {task.done && <Check size={10} strokeWidth={3} />}
                  </span>
                  {task.title}
                </li>
              ))}
            </ul>

            <div className="landing-benefit-week">
              <span className="landing-benefit-week-label">This week</span>
              <div className="landing-benefit-bars">
                {[55, 72, 64, 86, 78, 92, 68].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="landing-benefit-float">
            <span className="landing-benefit-float-icon">
              <Check size={14} strokeWidth={3} />
            </span>
            <div>
              <strong>3 tasks completed</strong>
              <span>A productive start to your day</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
