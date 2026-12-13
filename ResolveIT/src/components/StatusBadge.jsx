const COLORS = {
  submitted: "secondary",
  under_review: "info",
  in_progress: "warning",
  resolved: "success",
  rejected: "danger",
};

export default function StatusBadge({ status, label }) {
  return <span className={`badge text-bg-${COLORS[status] ?? "secondary"}`}>{label}</span>;
}
