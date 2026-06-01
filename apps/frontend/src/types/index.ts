export type Student = {
  id: string;
  name: string;
  email: string;
  grade: number;
  gpa: number;
  counselorId: string;
  enrollmentStatus: "active" | "at_risk" | string;
};

export type TaskStatus = "todo" | "in_progress" | "completed";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type UrgencyLevel = "low" | "medium" | "high" | "urgent";

export type Task = {
  id: string;
  studentId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  studentId: string;
  from: string;
  subject: string;
  preview: string;
  read: boolean;
  receivedAt: string;
};

export type ActionCenter = {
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
