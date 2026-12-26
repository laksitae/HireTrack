
export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  background,
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>

        <div
          className="stat-icon"
          style={{
            color: color,
            backgroundColor: background,
          }}
        >
          <Icon size={21} />
        </div>
      </div>

      <h2 className="stat-value">{value}</h2>

      <p className="stat-change">{change}</p>
    </div>
  );
}
