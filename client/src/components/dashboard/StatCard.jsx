
function StatCard({ title, value, type }) {
  return (
    <article className={`stat-card ${type}`}>
      <h3>{title}</h3>
      <p>{value}</p>
    </article>
  );
}

export default StatCard;
