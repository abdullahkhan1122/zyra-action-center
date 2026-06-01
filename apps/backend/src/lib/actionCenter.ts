import { messages, students, tasks } from "../data/zyra-mock-data.js";
import type { ActionCenterResponse, Task, TaskStatus, UrgencyLevel } from "../types.js";

const TODAY = "2026-06-01";
const allowedStatuses = new Set<TaskStatus>(["todo", "in_progress", "completed"]);

export function isValidTaskStatus(status: unknown): status is TaskStatus {
  return typeof status === "string" && allowedStatuses.has(status as TaskStatus);
}

export function getAllowedTaskStatuses(): TaskStatus[] {
  return Array.from(allowedStatuses);
}

export function findTask(taskId: string): Task | undefined {
  return tasks.find((task) => task.id === taskId);
}

export function buildActionCenter(studentId: string): ActionCenterResponse | null {
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return null;
  }

  const studentTasks = tasks
    .filter((task) => task.studentId === studentId)
    .sort((a, b) => {
      if (a.status === "completed" && b.status !== "completed") return 1;
      if (a.status !== "completed" && b.status === "completed") return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });

  const studentMessages = messages
    .filter((message) => message.studentId === studentId)
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));

  const unreadMessages = studentMessages.filter((message) => !message.read);
  const openTasks = studentTasks.filter((task) => task.status !== "completed");
  const overdueTasks = openTasks.filter((task) => task.dueDate < TODAY);
  const urgentTasks = openTasks.filter((task) => task.priority === "urgent");
  const highTasks = openTasks.filter((task) => task.priority === "high");
  const nextDueTask = [...openTasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  const urgency = calculateUrgency({
    studentStatus: student.enrollmentStatus,
    overdueCount: overdueTasks.length,
    urgentCount: urgentTasks.length,
    highCount: highTasks.length,
    unreadCount: unreadMessages.length,
  });

  return {
    student,
    tasks: studentTasks,
    messages: {
      unreadCount: unreadMessages.length,
      items: studentMessages,
    },
    summary: {
      totalTasks: studentTasks.length,
      openTasks: openTasks.length,
      completedTasks: studentTasks.length - openTasks.length,
      overdueTasks: overdueTasks.length,
      urgentTasks: urgentTasks.length,
      nextDueDate: nextDueTask?.dueDate ?? null,
    },
    urgency,
  };
}

function calculateUrgency(input: {
  studentStatus: string;
  overdueCount: number;
  urgentCount: number;
  highCount: number;
  unreadCount: number;
}): ActionCenterResponse["urgency"] {
  const reasons: string[] = [];
  let level: UrgencyLevel = "low";

  if (input.studentStatus === "at_risk") {
    reasons.push("Student is marked at risk");
    level = "medium";
  }

  if (input.unreadCount > 0) {
    reasons.push(`${input.unreadCount} unread message${input.unreadCount === 1 ? "" : "s"}`);
    level = maxUrgency(level, "medium");
  }

  if (input.highCount > 0) {
    reasons.push(`${input.highCount} high priority task${input.highCount === 1 ? "" : "s"}`);
    level = maxUrgency(level, "high");
  }

  if (input.urgentCount > 0) {
    reasons.push(`${input.urgentCount} urgent task${input.urgentCount === 1 ? "" : "s"}`);
    level = maxUrgency(level, "urgent");
  }

  if (input.overdueCount > 0) {
    reasons.push(`${input.overdueCount} overdue task${input.overdueCount === 1 ? "" : "s"}`);
    level = maxUrgency(level, "urgent");
  }

  return {
    level,
    reasons: reasons.length > 0 ? reasons : ["No immediate blockers"],
  };
}

function maxUrgency(current: UrgencyLevel, candidate: UrgencyLevel): UrgencyLevel {
  const rank: Record<UrgencyLevel, number> = {
    low: 1,
    medium: 2,
    high: 3,
    urgent: 4,
  };

  return rank[candidate] > rank[current] ? candidate : current;
}
