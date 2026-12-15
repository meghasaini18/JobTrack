
import StatCard from "../components/dashboard/StatCard";
import RecentApplications from "../components/dashboard/RecentApplications";

const statistics = [
  { id: 1, title: "Total Applications", value: 24, type: "applications" },
  { id: 2, title: "Interviews", value: 5, type: "interviews" },
  { id: 3, title: "Offers", value: 2, type: "offers" },
  { id: 4, title: "Rejected", value: 7, type: "rejected" },
];

function Dashboard() {
  return (
    <>
      <header className="dashboard-header">
        <div>
          <h1>Welcome to JobTrack</h1>
          <p>Track your job search journey.</p>
        </div>
      </header>

      <section className="stats-container">
        {statistics.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            type={stat.type}
          />
        ))}
      </section>

      <RecentApplications />
    </>
  );
}

export default Dashboard;
