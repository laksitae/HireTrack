
import { ClipboardList, Search } from "lucide-react";
import { useState } from "react";

const applicationData = [
  {
    id: 1,
    company: "Google",
    role: "Data Analyst Intern",
    date: "20 Dec 2026",
    status: "Interview",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineering Intern",
    date: "18 Dec 2026",
    status: "Shortlisted",
  },
  {
    id: 3,
    company: "Amazon",
    role: "Business Analyst Intern",
    date: "15 Dec 2026",
    status: "Under Review",
  },
  {
    id: 4,
    company: "Adobe",
    role: "Data Science Intern",
    date: "12 Dec 2026",
    status: "Applied",
  },
];

export default function Applications() {
  const [search, setSearch] = useState("");

  const filteredApplications = applicationData.filter((application) =>
    `${application.company} ${application.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="applications-page">
      <div className="welcome-section">
        <div>
          <h1>My Applications</h1>
          <p>Track and manage all your internship applications.</p>
        </div>
      </div>

      <div className="stats-grid application-summary">
        <div className="panel">
          <span>Total Applications</span>
          <h2>24</h2>
        </div>

        <div className="panel">
          <span>Interviews</span>
          <h2>8</h2>
        </div>

        <div className="panel">
          <span>Shortlisted</span>
          <h2>5</h2>
        </div>
      </div>

      <section className="panel applications-panel">
        <div className="panel-heading">
          <div>
            <h3>Application History</h3>
            <p>Your recently submitted applications.</p>
          </div>
        </div>

        <div className="internship-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search company or position..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {filteredApplications.length === 0 ? (
          <p>No matching applications found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((application) => (
                  <tr key={application.id}>
                    <td><strong>{application.company}</strong></td>
                    <td>{application.role}</td>
                    <td>{application.date}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          application.status === "Interview"
                            ? "purple"
                            : application.status === "Shortlisted"
                            ? "green"
                            : application.status === "Under Review"
                            ? "orange"
                            : "blue"
                        }`}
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
    </div>
  );
}
