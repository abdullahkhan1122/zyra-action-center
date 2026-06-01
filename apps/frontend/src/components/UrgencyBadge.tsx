import type { UrgencyLevel } from "../types";

export function UrgencyBadge({ level }: { level: UrgencyLevel }) {
  return <span className={`badge urgency-${level}`}>{level}</span>;
}
