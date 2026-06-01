import type { Task, TaskStatus } from "../types";

const statusLabels: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  completed: "Completed",
};

export function TaskList({
  tasks,
  updatingTaskId,
  isUpdating,
  onStatusChange,
}: {
  tasks: Task[];
  updatingTaskId?: string;
  isUpdating: boolean;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
}) {
  return (
    <div className="task-list">
      {tasks.map((task) => {
        const isOverdue = task.status !== "completed" && task.dueDate < "2026-06-01";
        const isCurrentTaskUpdating = isUpdating && updatingTaskId === task.id;

        return (
          <article className="task-item" key={task.id}>
            <div className="task-main">
              <div className="task-title-row">
                <h3>{task.title}</h3>
                <span className={`priority-pill priority-${task.priority}`}>
                  {task.priority}
                </span>
              </div>
              <p>{task.description}</p>
              <div className="task-meta">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    style={{ width: "14px", height: "14px" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z"
                    />
                  </svg>
                  Due {formatDate(task.dueDate)}
                </span>
                {isOverdue ? <span className="overdue">Overdue</span> : null}
              </div>
            </div>
            <label className="status-control">
              <span>Status</span>
              <div style={{ position: "relative" }}>
                <select
                  value={task.status}
                  disabled={isCurrentTaskUpdating}
                  onChange={(event) => onStatusChange(task.id, event.target.value as TaskStatus)}
                >
                  {(Object.keys(statusLabels) as TaskStatus[]).map((status) => (
                    <option key={status} value={status}>
                      {statusLabels[status]}
                    </option>
                  ))}
                </select>
                {isCurrentTaskUpdating ? (
                  <div
                    style={{
                      position: "absolute",
                      right: "34px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "12px",
                      height: "12px",
                      border: "2px solid rgba(0,0,0,0.1)",
                      borderTopColor: "var(--indigo-600)",
                      borderRadius: "50%",
                      animation: "spin 0.6s linear infinite",
                    }}
                  />
                ) : null}
              </div>
            </label>
          </article>
        );
      })}
    </div>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
