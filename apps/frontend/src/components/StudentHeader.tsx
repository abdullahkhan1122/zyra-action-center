import type { ActionCenter, Student } from "../types";
import { UrgencyBadge } from "./UrgencyBadge";

export function StudentHeader({
  student,
  urgency,
}: {
  student: Student;
  urgency: ActionCenter["urgency"];
}) {
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section className="student-card" aria-labelledby="student-name">
      <div className="student-identity">
        <div className="avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="student-copy">
          <div className="student-name-row">
            <h2 id="student-name">{student.name}</h2>
            <UrgencyBadge level={urgency.level} />
          </div>
          <p className="student-email">{student.email}</p>
          <div className="student-meta-line" aria-label="Student details">
            Grade {student.grade} <span>·</span> {student.gpa.toFixed(2)} GPA <span>·</span> {student.enrollmentStatus.replace("_", " ")}
          </div>
        </div>
      </div>
    </section>
  );
}
