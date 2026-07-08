const priorityConfig = {
  low: { label: "Low", dot: "bg-stamp-slate" },
  medium: { label: "Medium", dot: "bg-stamp-amber" },
  high: { label: "High", dot: "bg-stamp-red" },
  urgent: { label: "Urgent", dot: "bg-stamp-red" },
};

const PriorityTag = ({ priority }) => {
  const config = priorityConfig[priority] || priorityConfig.medium;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-soft font-medium">
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label} priority
    </span>
  );
};

export default PriorityTag;
