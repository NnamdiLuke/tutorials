import {
  Bell,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  Plus,
  Search,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const sidebarItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Today", icon: CalendarDays, active: false },
  { label: "Upcoming", icon: CalendarCheck, active: false },
  { label: "Completed", icon: CheckCircle2, active: false },
  { label: "Projects", icon: FolderKanban, active: false },
] as const;

const previewStats = [
  { label: "Total tasks", value: "24", icon: ListTodo, tone: "indigo" },
  { label: "Completed", value: "14", icon: CheckCircle2, tone: "green" },
  { label: "Pending", value: "10", icon: Clock, tone: "amber" },
  { label: "Today's tasks", value: "6", icon: CalendarDays, tone: "blue" },
  { label: "Upcoming", value: "8", icon: CalendarCheck, tone: "violet" },
] as const;

const previewTasks = [
  {
    title: "Review project roadmap",
    meta: "Work · 9:00 AM",
    priority: "High",
    done: true,
  },
  {
    title: "Reply to client emails",
    meta: "Work · 10:30 AM",
    priority: "Medium",
    done: true,
  },
  {
    title: "Finalize landing page copy",
    meta: "Marketing · 11:30 AM",
    priority: "High",
    done: false,
  },
  {
    title: "Design review with team",
    meta: "Work · 2:00 PM",
    priority: "Medium",
    done: false,
  },
  {
    title: "Update weekly goals",
    meta: "Personal · 4:00 PM",
    priority: "Low",
    done: false,
  },
  {
    title: "Plan tomorrow's priorities",
    meta: "Personal · 5:30 PM",
    priority: "Low",
    done: true,
  },
] as const;

const upcomingItems = [
  { title: "Product sync", when: "Apr 15" },
  { title: "Quarterly planning", when: "Apr 17" },
  { title: "Team retro", when: "Apr 19" },
] as const;

export default function ProductPreview() {
  return (
    <section className="landing-preview-section" aria-labelledby="preview-title">
      <div className="landing-container">
        <SectionHeading
          id="preview-title"
          eyebrow="Product preview"
          title="Your whole day, at a glance"
          description="A focused workspace that shows what matters now, what is complete and what comes next."
        />

        <figure className="landing-preview-figure">
          <div className="landing-preview-frame">
            <div className="landing-dashboard" aria-hidden="true">
              <div className="dash-chrome">
                <div className="dash-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="dash-url">app.taskflow.local/dashboard</div>
                <div className="dash-chrome-spacer" />
              </div>

              <div className="dash-body">
                <aside className="dash-sidebar">
                  <div className="dash-logo">
                    <span className="dash-logo-mark">T</span>
                    TaskFlow
                  </div>

                  <nav className="dash-nav">
                    {sidebarItems.map(({ label, icon: Icon, active }) => (
                      <div
                        key={label}
                        className={active ? "dash-nav-item active" : "dash-nav-item"}
                      >
                        <Icon size={14} strokeWidth={2} />
                        {label}
                      </div>
                    ))}
                  </nav>

                  <div className="dash-upgrade">
                    <p className="dash-upgrade-title">Weekly goal</p>
                    <p className="dash-upgrade-text">18 of 25 tasks complete</p>
                    <div className="dash-mini-progress">
                      <span />
                    </div>
                  </div>

                  <div className="dash-user">
                    <span className="dash-avatar">AM</span>
                    <div>
                      <p className="dash-user-name">Alex Morgan</p>
                      <p className="dash-user-role">Personal workspace</p>
                    </div>
                  </div>
                </aside>

                <div className="dash-main">
                  <div className="dash-header">
                    <div>
                      <p className="dash-date">Tuesday, April 14</p>
                      <p className="dash-greeting">Good morning, Alex</p>
                    </div>
                    <div className="dash-header-actions">
                      <span className="dash-search">
                        <Search size={13} />
                        Search tasks
                      </span>
                      <span className="dash-icon-button">
                        <Bell size={14} />
                      </span>
                      <span className="dash-avatar">AM</span>
                    </div>
                  </div>

                  <div className="dash-stats">
                    {previewStats.map(({ label, value, icon: Icon, tone }) => (
                      <div key={label} className={`dash-stat tone-${tone}`}>
                        <div className="dash-stat-top">
                          <span>{label}</span>
                          <Icon size={13} />
                        </div>
                        <p className="dash-stat-value">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="dash-grid">
                    <div className="dash-panel dash-tasks-panel">
                      <div className="dash-panel-head">
                        <div>
                          <p className="dash-panel-title">Today's tasks</p>
                          <p className="dash-panel-sub">6 tasks · 3 completed</p>
                        </div>
                        <span className="dash-add-button">
                          <Plus size={13} />
                          Add task
                        </span>
                      </div>

                      <ul className="dash-task-list">
                        {previewTasks.map((task) => (
                          <li
                            key={task.title}
                            className={task.done ? "dash-task done" : "dash-task"}
                          >
                            <span className={task.done ? "dash-check done" : "dash-check"}>
                              {task.done && <Check size={10} strokeWidth={3} />}
                            </span>
                            <span className="dash-task-copy">
                              <span className="dash-task-title">{task.title}</span>
                              <span className="dash-task-meta">{task.meta}</span>
                            </span>
                            <span className={`dash-priority ${task.priority.toLowerCase()}`}>
                              {task.priority}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="dash-side-panels">
                      <div className="dash-panel dash-progress-panel">
                        <div className="dash-panel-head">
                          <div>
                            <p className="dash-panel-title">Daily progress</p>
                            <p className="dash-panel-sub">Tasks completed today</p>
                          </div>
                        </div>
                        <div className="dash-progress-ring">
                          <div className="dash-progress-ring-inner">
                            <strong>58%</strong>
                            <span>complete</span>
                          </div>
                        </div>
                        <div className="dash-progress-legend">
                          <span>
                            <i className="dash-dot done-dot" />
                            Completed
                          </span>
                          <span>
                            <i className="dash-dot pending-dot" />
                            Pending
                          </span>
                        </div>
                      </div>

                      <div className="dash-panel dash-upcoming-panel">
                        <p className="dash-panel-title">Upcoming</p>
                        <div className="dash-upcoming-list">
                          {upcomingItems.map((item) => (
                            <div key={item.title} className="dash-upcoming-item">
                              <span className="dash-upcoming-dot" />
                              <span className="dash-upcoming-title">{item.title}</span>
                              <span className="dash-upcoming-when">{item.when}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <figcaption className="sr-only">
            Preview of the TaskFlow dashboard showing 24 total tasks, 14 completed tasks, 10
            pending tasks, 6 tasks due today and 8 upcoming tasks, a task list with completion
            indicators and priority labels, and a daily progress indicator.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
