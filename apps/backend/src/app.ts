import crypto from "node:crypto";
import cors from "cors";
import express from "express";
import { studentsRouter } from "./routes/students.js";
import { tasksRouter } from "./routes/tasks.js";

export function createApp() {
  const app = express();
  const clientOrigin = (process.env.CLIENT_ORIGIN ?? "http://localhost:5173").replace(/\/+$/, "");

  app.use(cors({ origin: clientOrigin }));
  app.use(express.json());

  app.use((request, response, next) => {
    const start = process.hrtime.bigint();
    const requestId = request.header("x-request-id") || crypto.randomUUID();

    response.setHeader("x-request-id", requestId);
    response.locals.requestId = requestId;

    response.on("finish", () => {
      const durationMs = Number(process.hrtime.bigint() - start) / 1_000_000;
      console.info(
        `[${requestId}] ${request.method} ${request.originalUrl} -> ${response.statusCode} (${durationMs.toFixed(1)}ms)`,
      );
    });

    next();
  });

  app.get("/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.use("/students", studentsRouter);
  app.use("/tasks", tasksRouter);

  app.use((_request, response) => {
    response.status(404).json({
      error: "NOT_FOUND",
      message: "The requested route does not exist.",
      requestId: response.locals.requestId as string,
    });
  });

  app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
    const requestId = response.locals.requestId as string | undefined;
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";
    console.error(`[${requestId ?? "unknown"}]`, error);

    response.status(500).json({
      error: "INTERNAL_SERVER_ERROR",
      message,
      requestId: requestId ?? "unknown",
    });
  });

  return app;
}
