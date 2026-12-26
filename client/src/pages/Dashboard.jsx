import { useOutletContext } from "react-router-dom";
import StatCard from "../components/dashboard/StatCard";
import RecentApplications from "../components/dashboard/RecentApplications";

function Dashboard() {
  const {applications} = useOutletContext();

  const statistics = [
  { id: 1, title: "Total Applications", value: applications.length, type: "total" },
  { id: 2, title: "Interviews", value: applications.filter((app) => app.status === "Interview").length, type: "interview" },
  { id: 3, title: "Offers", value: applications.filter((app) => app.status === "Offer").length, type: "offer" },
  { id: 4, title: "Rejected", value: applications.filter((app) => app.status === "Rejected").length, type: "rejected" },
];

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

      <RecentApplications application={applications} />
    </>
  );
}

export default Dashboard;
