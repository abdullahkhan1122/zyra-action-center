import cors from "cors";
import express from "express";
import { studentsRouter } from "./routes/students.js";
import { tasksRouter } from "./routes/tasks.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/students", studentsRouter);
app.use("/tasks", tasksRouter);

app.use((_request, response) => {
  response.status(404).json({
    error: "NOT_FOUND",
    message: "The requested route does not exist.",
  });
});

app.listen(port, () => {
  console.log(`Zyra Action Center API listening on http://localhost:${port}`);
});
