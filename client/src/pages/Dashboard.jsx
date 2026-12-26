
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/StatCard";
import ApplicationChart from "../components/ApplicationChart";

const applications = [
  {
    company: "Google",
    role: "Data Analyst Intern",
    date: "20 Dec 2026",
    status: "Interview",
    color: "purple",
  },
  {
    company: "Microsoft",
    role: "Software Engineering Intern",
    date: "18 Dec 2026",
    status: "Shortlisted",
    color: "green",
  },
  {
    company: "Amazon",
    role: "Business Analyst Intern",
    date: "15 Dec 2026",
    status: "Under Review",
    color: "orange",
  },
  {
    company: "Adobe",
    role: "Data Science Intern",
    date: "12 Dec 2026",
    status: "Applied",
    color: "blue",
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="welcome-section">
        <div>
          <h1>Welcome back, Laksita!</h1>
          <p>Here's what's happening with your internship journey.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => (window.location.href = "/internships")}
        >
          Find Internships <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Applications"
          value="24"
          change="+4 this month"
          icon={BriefcaseBusiness}
          color="#6956e8"
          background="#eeebff"
        />

        <StatCard
          title="Interviews"
          value="8"
          change="2 upcoming"
          icon={CalendarCheck}
          color="#219b72"
          background="#e4f7ef"
        />

        <StatCard
          title="Shortlisted"
          value="5"
          change="Great progress!"
          icon={Trophy}
          color="#e59a28"
          background="#fff4df"
        />

        <StatCard
          title="Pending Responses"
          value="11"
          change="Awaiting updates"
          icon={Clock}
          color="#4789d8"
          background="#e9f2ff"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Application Activity</h3>
              <p>Your applications over the last six months</p>
            </div>
            <span className="period-label">Last 6 months</span>
          </div>

          <ApplicationChart />
        </section>

        <section className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <h3>Application Progress</h3>
              <p>Your current application status</p>
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>Applied</span>
              <strong>11</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill purple-fill" style={{ width: "46%" }} />
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>Under Review</span>
              <strong>5</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill blue-fill" style={{ width: "21%" }} />
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>Interview</span>
              <strong>5</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill orange-fill" style={{ width: "21%" }} />
            </div>
          </div>

          <div className="progress-item">
            <div className="progress-info">
              <span>Shortlisted</span>
              <strong>3</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill green-fill" style={{ width: "12%" }} />
            </div>
          </div>
        </section>
      </div>

      <section className="panel applications-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Applications</h3>
            <p>Keep track of your latest internship applications.</p>
          </div>

          <a href="/applications" className="view-all-link">
            View all <ArrowUpRight size={16} />
          </a>
        </div>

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
              {applications.map((application) => (
                <tr key={application.company}>
                  <td><strong>{application.company}</strong></td>
                  <td>{application.role}</td>
                  <td>{application.date}</td>
                  <td>
                    <span className={`status-badge ${application.color}`}>
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
