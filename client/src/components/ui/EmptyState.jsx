const EmptyState = ({ title, description, action }) => {
  return (
    <div className="folder-card px-8 py-14 text-center flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full border-2 border-dashed border-paper-line flex items-center justify-center text-ink-soft font-mono text-xs">
        ∅
      </div>
      <h3 className="text-lg font-display font-medium">{title}</h3>
      {description && <p className="text-sm text-ink-soft max-w-sm">{description}</p>}
      {action}
    </div>
  );
};

export default EmptyState;
