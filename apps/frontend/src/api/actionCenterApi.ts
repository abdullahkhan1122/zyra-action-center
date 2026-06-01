import type { ActionCenter, Task, TaskStatus } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message ?? `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getActionCenter(studentId: string): Promise<ActionCenter> {
  return request<ActionCenter>(`/students/${studentId}/action-center`);
}

export function updateTaskStatus(input: {
  taskId: string;
  status: TaskStatus;
}): Promise<{ task: Task }> {
  return request<{ task: Task }>(`/tasks/${input.taskId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: input.status }),
  });
}
