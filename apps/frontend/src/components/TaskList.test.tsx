import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TaskList } from "./TaskList";

describe("TaskList", () => {
  it("renders task content and calls status update handler", () => {
    const onStatusChange = vi.fn();

    render(
      <TaskList
        tasks={[
          {
            id: "tsk_001",
            studentId: "stu_001",
            title: "Submit FAFSA application",
            description: "Deadline is approaching. Student has not started the form.",
            status: "todo",
            priority: "urgent",
            dueDate: "2026-06-05",
            createdAt: "2026-05-13T14:00:00Z",
            updatedAt: "2026-05-13T14:00:00Z",
          },
        ]}
        isUpdating={false}
        onStatusChange={onStatusChange}
      />,
    );

    expect(screen.getByText("Submit FAFSA application")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "completed" } });

    expect(onStatusChange).toHaveBeenCalledWith("tsk_001", "completed");
  });
});
