import { messages, students, tasks } from "./data/zyra-mock-data.js";

export type Student = (typeof students)[number];
export type Task = (typeof tasks)[number];
export type Message = (typeof messages)[number];

export type TaskStatus = "todo" | "in_progress" | "completed";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type UrgencyLevel = "low" | "medium" | "high" | "urgent";

export type ActionCenterResponse = {
  student: Student;
  tasks: Task[];
  messages: {
    unreadCount: number;
    items: Message[];
  };
  summary: {
    totalTasks: number;
    openTasks: number;
    completedTasks: number;
    overdueTasks: number;
    urgentTasks: number;
    nextDueDate: string | null;
  };
  urgency: {
    level: UrgencyLevel;
    reasons: string[];
  };
};
