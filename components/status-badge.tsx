import { requestStatusLabels } from "@/lib/data/business-card-store";
import type { RequestStatus } from "@/lib/types";

const toneClassMap: Record<RequestStatus, string> = {
  submitted: "badge badge-submitted",
  reviewing: "badge badge-reviewing",
  ready: "badge badge-ready",
  needs_revision: "badge badge-needs-revision",
  completed: "badge badge-completed"
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  return <span className={toneClassMap[status]}>{requestStatusLabels[status]}</span>;
}
