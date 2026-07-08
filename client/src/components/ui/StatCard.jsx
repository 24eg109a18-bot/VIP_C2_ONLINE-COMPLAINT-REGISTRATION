const StatCard = ({ label, value, accent = "text-ink" }) => {
  return (
    <div className="folder-card px-5 py-5">
      <p className="font-mono text-[10px] tracking-[0.2em] text-ink-soft uppercase">{label}</p>
      <p className={`font-display text-3xl mt-2 ${accent}`}>{value}</p>
    </div>
  );
};

export default StatCard;
