import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getActionCenter, updateTaskStatus } from "../api/actionCenterApi";
import { useActionCenterStore } from "../store/actionCenterStore";
import type { TaskStatus } from "../types";
import { EmptyState } from "./EmptyState";
import { MetricCard } from "./MetricCard";
import { StudentHeader } from "./StudentHeader";
import { TaskList } from "./TaskList";
import { UnreadMessages } from "./UnreadMessages";
import zyraAiLogo from "./ui/zyra_ai_logo.jpeg";

const students = [
  { id: "stu_001", label: "Maya Patel" },
  { id: "stu_002", label: "Jordan Lee" },
  { id: "stu_003", label: "Carlos Rivera" },
];

export function ActionCenterPage() {
  const queryClient = useQueryClient();
  const { selectedStudentId, setSelectedStudentId, taskFilter, setTaskFilter } = useActionCenterStore();

  const actionCenterQuery = useQuery({
    queryKey: ["action-center", selectedStudentId],
    queryFn: () => getActionCenter(selectedStudentId),
  });

  const statusMutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["action-center", selectedStudentId] });
    },
  });

  const handleStatusChange = (taskId: string, status: TaskStatus) => {
    statusMutation.mutate({ taskId, status });
  };

  const actionCenter = actionCenterQuery.data;
  const filteredTasks =
    actionCenter?.tasks.filter((task) => {
      if (taskFilter === "open") return task.status !== "completed";
      if (taskFilter === "completed") return task.status === "completed";
      return true;
    }) ?? [];
  const metricCharts = actionCenter ? getMetricCharts(actionCenter.summary, actionCenter.messages.unreadCount) : null;

  return (
    <main className="app-shell">
      <section className="hero-panel" aria-labelledby="dashboard-title">
        <div className="hero-content">
          <div className="brand-lockup" aria-label="Zyra AI">
            <img src={zyraAiLogo} alt="" className="brand-logo" />
            <div>
              <span>Zyra AI</span>
              <small>Counselor Workspace</small>
            </div>
          </div>
          <h1 id="dashboard-title">Student Action Center</h1>
          <p className="hero-copy">Focus on what needs a counselor response today.</p>
        </div>

        <div className="hero-side">
          <label className="student-switcher">
            <span>Viewing Student</span>
            <select value={selectedStudentId} onChange={(event) => setSelectedStudentId(event.target.value)}>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.label}
                </option>
              ))}
            </select>
          </label>
          {actionCenter ? (
            <div className="today-focus" aria-label="Current focus">
              <span>Today</span>
              <strong>{actionCenter.summary.openTasks}</strong>
              <small>open actions</small>
            </div>
          ) : null}
        </div>
      </section>

      {actionCenterQuery.isLoading ? (
        <LoadingState />
      ) : actionCenterQuery.isError ? (
        <ErrorState message={(actionCenterQuery.error as Error).message} onRetry={() => actionCenterQuery.refetch()} />
      ) : actionCenter ? (
        <>
          <section className="student-overview" aria-label="Student overview">
            <StudentHeader student={actionCenter.student} urgency={actionCenter.urgency} />
          </section>

          <div className="metrics-grid" aria-label="Action center summary">
            <MetricCard
              label="Open Tasks"
              value={actionCenter.summary.openTasks}
              tone="blue"
              helper="Current queue"
              {...metricCharts!.open}
            />
            <MetricCard
              label="Overdue Items"
              value={actionCenter.summary.overdueTasks}
              tone="red"
              helper="Needs review"
              {...metricCharts!.overdue}
            />
            <MetricCard
              label="Unread Messages"
              value={actionCenter.messages.unreadCount}
              tone="amber"
              helper="Inbox alerts"
              {...metricCharts!.messages}
            />
            <MetricCard
              label="Completed"
              value={actionCenter.summary.completedTasks}
              tone="green"
              helper="Closed tasks"
              {...metricCharts!.completed}
            />
          </div>

          <div className="dashboard-grid">
            <section className="task-panel" id="tasks" aria-labelledby="task-list-title">
              <div className="panel-heading">
                <div>
                  <h2 id="task-list-title">Priority Tasks</h2>
                </div>
                <div className="segmented-control" aria-label="Filter tasks">
                  {(["open", "all", "completed"] as const).map((filter) => (
                    <button
                      key={filter}
                      className={taskFilter === filter ? "active" : ""}
                      type="button"
                      onClick={() => setTaskFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {filteredTasks.length > 0 ? (
                <TaskList
                  tasks={filteredTasks}
                  updatingTaskId={statusMutation.variables?.taskId}
                  isUpdating={statusMutation.isPending}
                  onStatusChange={handleStatusChange}
                />
              ) : (
                <EmptyState title="No tasks in this view" description="Change the filter to review other work." />
              )}

              {statusMutation.isError ? (
                <p className="inline-error" role="alert">
                  {(statusMutation.error as Error).message}
                </p>
              ) : null}
            </section>

            <aside className="insight-column" id="messages" aria-label="Messages and urgency context">
              <UnreadMessages messages={actionCenter.messages.items} unreadCount={actionCenter.messages.unreadCount} />
              <section className="context-panel" id="signals">
                <p className="section-kicker">Signals</p>
                <h2>Why this matters</h2>
                <ul className="reason-list">
                  {actionCenter.urgency.reasons.slice(0, 2).map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </>
      ) : null}
    </main>
  );
}

function getMetricCharts(
  summary: {
    totalTasks: number;
    openTasks: number;
    completedTasks: number;
    overdueTasks: number;
    urgentTasks: number;
  },
  unreadCount: number,
) {
  const stable = Math.max(summary.totalTasks, 1);
  const completionRate = Math.round((summary.completedTasks / stable) * 100);

  return {
    open: {
      trendLabel: summary.openTasks > summary.completedTasks ? "+3.52%" : "Stable",
      trendDirection: summary.openTasks > summary.completedTasks ? "up" : "flat",
    },
    overdue: {
      trendLabel: summary.overdueTasks > 0 ? `${summary.overdueTasks} pending` : "Clear",
      trendDirection: summary.overdueTasks > 0 ? "up" : "flat",
    },
    messages: {
      trendLabel: unreadCount > 0 ? "+14.8%" : "Clear",
      trendDirection: unreadCount > 0 ? "up" : "flat",
    },
    completed: {
      trendLabel: `${completionRate}%`,
      trendDirection: summary.completedTasks > 0 ? "up" : "flat",
    },
  } as const;
}

function LoadingState() {
  return (
    <div className="loading-stack">
      <div className="skeleton-card" />
      <div className="skeleton-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton-metric" />
        ))}
      </div>
      <section className="state-panel" aria-live="polite">
        <div className="spinner" />
        <div>
          <h2>Loading action center</h2>
          <p>Fetching the latest student priorities and messages.</p>
        </div>
      </section>
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section className="state-panel error" role="alert">
      <div>
        <h2>Unable to load action center</h2>
        <p>{message}</p>
      </div>
      <button type="button" onClick={onRetry}>
        Retry
      </button>
    </section>
  );
}
