import { useState } from "react";
import { useOutletContext } from "react-router-dom";

function Applications() {
const {applications, setApplications} = useOutletContext();
const [formData, setFormData] = useState({
  company: "", 
  role: "",
  date: "",
  status: "Applied",
});

function handleChange(event){
  const {name, value} = event.target;
  setFormData((previousData)=>({
    ...previousData, [name]:value,
  }))
}

function handleStatusChange(id, newStatus) {
    setApplications((previousApplications) =>
      previousApplications.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    );
  }

  function handleDelete(id) {
    setApplications((previousApplications) =>
      previousApplications.filter(
        (application) => application.id !== id
      )
    );
  }
  
function handleSubmit(event) {
    event.preventDefault();

    const newApplication = {
      id: crypto.randomUUID(),
      ...formData,
    };

    setApplications((previousApplications) => [
      ...previousApplications,
      newApplication,
    ]);

    setFormData({
      company: "",
      role: "",
      date: "",
      status: "Applied",
    });
  }

return (
  <section className="application-section">
    <h1>My Applications</h1>
    <p>Manage and track your job applications.</p>

    <form className="application-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="company">Company Name</label>
        <input id="company"
        name="company"
        value={formData.company}
        onChange={handleChange}
        placeholder="e.g. Google"
        required/>
      </div>
      <div className="form-group">
        <label htmlFor="role">Job Title</label>
        <input id="role"
        name="role"
        value={formData.role}
        onChange={handleChange}
        placeholder="e.g. React developer"
        required/>
      </div>
      <div className="form-group">
        <label htmlFor="date">Applied Date</label>
        <input id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        placeholder="e.g. Google"
        required/>
      </div>
      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select id="status"
        name="status"
        value={formData.status}
        onChange={handleChange}>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
          </select>
      </div>
      <button type="submit">Add Application</button>  
    </form>

<div className="application-list">
<h2>All applications ({applications.length})</h2>

{applications.length === 0 ? 
(<p>No applications yet.Add your first application!</p>): 
(applications.map((application) => (
  <article className="application-item" key={application.id}>
            <div>
              <h3>{application.company}</h3>
              <p>{application.role}</p>
              <small>{application.date}</small>
              </div>
              <div className="application-actions">
                <select value={application.status} 
                onChange={(event)=> handleStatusChange
                  (application.id, event.target.value)
                } 
                aria-label={`Status for ${application.company}`}>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <button type="button" className="delete-button" 
                onClick={() => handleDelete(application.id)}>Delete</button>
              </div>
              </article>
)))}
</div>
  </section>
);
}

export default Applications;