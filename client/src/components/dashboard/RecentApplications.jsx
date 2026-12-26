function RecentApplications({applications = []}) {
  const recentApplications = [...applications].slice(-5).reverse();

  return (
    <section className="applications-section">
      <div className="section-header">
        <h2>Recent Applications</h2>
      </div>

      {recentApplications.length === 0 ? (
        <p>No applications available.</p>
      ) : (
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
            {recentApplications.map((application) => (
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
      )}
    </section>
  );
}

export default RecentApplications;
