const variants = {
  primary: "bg-ink text-paper hover:bg-ink-light",
  secondary: "bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper",
  danger: "bg-transparent text-stamp-red border border-stamp-red hover:bg-stamp-red hover:text-paper",
  ghost: "bg-transparent text-ink-soft hover:text-ink",
};

const Button = ({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  className = "",
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium tracking-wide rounded-sm transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
