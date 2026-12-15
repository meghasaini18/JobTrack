
const applications = [
  {
    id: 1,
    company: "Google",
    role: "React Developer",
    date: "12 Dec 2026",
    status: "Interview",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Frontend Developer",
    date: "10 Dec 2026",
    status: "Applied",
  },
  {
    id: 3,
    company: "Amazon",
    role: "MERN Developer",
    date: "08 Dec 2026",
    status: "Rejected",
  },
];

function RecentApplications() {
  return (
    <section className="applications-section">
      <div className="section-header">
        <h2>Recent Applications</h2>
        <a href="#">View All</a>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Title</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr key={application.id}>
                <td>{application.company}</td>
                <td>{application.role}</td>
                <td>{application.date}</td>
                <td>
                  <span
                    className={`status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentApplications;
