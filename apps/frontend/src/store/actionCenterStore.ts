import { create } from "zustand";

type TaskFilter = "all" | "open" | "completed";

type ActionCenterStore = {
  selectedStudentId: string;
  taskFilter: TaskFilter;
  setSelectedStudentId: (studentId: string) => void;
  setTaskFilter: (filter: TaskFilter) => void;
};

export const useActionCenterStore = create<ActionCenterStore>((set) => ({
  selectedStudentId: "stu_001",
  taskFilter: "open",
  setSelectedStudentId: (studentId) => set({ selectedStudentId: studentId }),
  setTaskFilter: (taskFilter) => set({ taskFilter }),
}));
