import { describe, expect, it } from "vitest";
import { buildActionCenter, isValidTaskStatus } from "./actionCenter.js";

describe("buildActionCenter", () => {
  it("aggregates student tasks, messages, summary, and urgency", () => {
    const result = buildActionCenter("stu_001");

    expect(result?.student.name).toBe("Maya Patel");
    expect(result?.tasks).toHaveLength(5);
    expect(result?.messages.unreadCount).toBe(2);
    expect(result?.messages.items).toHaveLength(3);
    expect(result?.summary.openTasks).toBe(4);
    expect(result?.urgency.level).toBe("urgent");
  });

  it("returns null for unknown students", () => {
    expect(buildActionCenter("missing")).toBeNull();
  });
});

describe("isValidTaskStatus", () => {
  it("accepts known statuses", () => {
    expect(isValidTaskStatus("todo")).toBe(true);
    expect(isValidTaskStatus("in_progress")).toBe(true);
    expect(isValidTaskStatus("completed")).toBe(true);
  });

  it("rejects unknown statuses", () => {
    expect(isValidTaskStatus("blocked")).toBe(false);
  });
});
