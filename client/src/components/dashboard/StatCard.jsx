
function StatCard({ title, value, type }) {
  return (
    <article className={`stat-card ${type}`}>
      <h3>{title}</h3>
      <h2>{value}</h2>
    </article>
  );
}

export default StatCard;
