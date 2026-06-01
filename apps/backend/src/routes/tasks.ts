import { Router } from "express";
import { findTask, getAllowedTaskStatuses, isValidTaskStatus } from "../lib/actionCenter.js";

export const tasksRouter = Router();

tasksRouter.patch("/:taskId/status", (request, response) => {
  const task = findTask(request.params.taskId);

  if (!task) {
    response.status(404).json({
      error: "TASK_NOT_FOUND",
      message: `No task found for id '${request.params.taskId}'.`,
    });
    return;
  }

  const status = request.body?.status;

  if (!isValidTaskStatus(status)) {
    response.status(400).json({
      error: "INVALID_TASK_STATUS",
      message: "Task status must be one of the allowed values.",
      allowedStatuses: getAllowedTaskStatuses(),
    });
    return;
  }

  task.status = status;
  task.updatedAt = new Date().toISOString();

  response.json({ task });
});
