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
  const getPriorityIcon = (priority: Task["priority"]) => {
    switch (priority) {
      case "urgent":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            style={{ width: "12px", height: "12px", marginRight: "4px" }}
          >
            <path
              fillRule="evenodd"
              d="M13.5 4.938a7 7 0 11-9.006 1.737c.2-.026.39-.152.484-.33a3.001 3.001 0 015.658-.775.5.5 0 00.672.223.5.5 0 00.223-.672A5.001 5.001 0 0013.5 4.938z"
              clipRule="evenodd"
            />
            <path d="M12.73 11.23a.75.75 0 00-1.16-.76l-1.07 1.07a1 1 0 01-1.42 0l-1.07-1.07a.75.75 0 10-1.06 1.06l1.07 1.07a2.5 2.5 0 003.54 0l1.07-1.07z" />
          </svg>
        );
      case "high":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            style={{ width: "12px", height: "12px", marginRight: "4px" }}
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "medium":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            style={{ width: "12px", height: "12px", marginRight: "4px" }}
          >
            <path
              fillRule="evenodd"
              d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "low":
      default:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            style={{ width: "12px", height: "12px", marginRight: "4px" }}
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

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
                  {getPriorityIcon(task.priority)}
                  {task.priority}
                </span>
              </div>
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
                {isOverdue ? (
                  <span className="overdue">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      style={{ width: "12px", height: "12px", marginRight: "4px" }}
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Overdue
                  </span>
                ) : null}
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
