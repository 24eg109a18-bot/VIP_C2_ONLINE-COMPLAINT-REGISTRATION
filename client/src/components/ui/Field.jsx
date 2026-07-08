export const TextArea = ({ label, id, error, className = "", ...rest }) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold tracking-wide uppercase text-ink-soft">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className="bg-paper-card border border-paper-line rounded-sm px-3 py-2 text-sm text-ink placeholder:text-ink-soft/50 focus:border-ink outline-none transition-colors resize-none"
        {...rest}
      />
      {error && <span className="text-xs text-stamp-red">{error}</span>}
    </div>
  );
};

export const Select = ({ label, id, error, children, className = "", ...rest }) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-xs font-semibold tracking-wide uppercase text-ink-soft">
          {label}
        </label>
      )}
      <select
        id={id}
        className="bg-paper-card border border-paper-line rounded-sm px-3 py-2 text-sm text-ink focus:border-ink outline-none transition-colors"
        {...rest}
      >
        {children}
      </select>
      {error && <span className="text-xs text-stamp-red">{error}</span>}
    </div>
  );
};
