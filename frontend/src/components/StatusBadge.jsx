/**
 * StatusBadge — displays a color-coded pill for ticket status.
 * Open = green, In Progress = amber, Closed = slate
 */
export default function StatusBadge({ status }) {
  const styles = {
    Open: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    "In Progress": "bg-amber-100 text-amber-700 border border-amber-200",
    Closed: "bg-slate-100 text-slate-500 border border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        styles[status] || styles["Open"]
      }`}
    >
      {status}
    </span>
  );
}
