const statusConfig = {
  pending: { label: "Pending", color: "border-stamp-amber text-stamp-amber" },
  assigned: { label: "Assigned", color: "border-stamp-slate text-stamp-slate" },
  "in-progress": { label: "In Progress", color: "border-stamp-slate text-stamp-slate" },
  resolved: { label: "Resolved", color: "border-stamp-green text-stamp-green" },
  rejected: { label: "Rejected", color: "border-stamp-red text-stamp-red" },
};

const StatusStamp = ({ status }) => {
  const config = statusConfig[status] || statusConfig.pending;
  return <span className={`stamp ${config.color}`}>{config.label}</span>;
};

export default StatusStamp;
