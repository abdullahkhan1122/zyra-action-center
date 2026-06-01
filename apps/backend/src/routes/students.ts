import { Router } from "express";
import { buildActionCenter } from "../lib/actionCenter.js";

export const studentsRouter = Router();

studentsRouter.get("/:id/action-center", (request, response) => {
  const actionCenter = buildActionCenter(request.params.id);

  if (!actionCenter) {
    response.status(404).json({
      error: "STUDENT_NOT_FOUND",
      message: `No student found for id '${request.params.id}'.`,
    });
    return;
  }

  response.json(actionCenter);
});
