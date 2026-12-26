
import { CalendarDays, Clock, MapPin, Video } from "lucide-react";

const interviewList = [
  {
    id: 1,
    company: "Google",
    role: "Data Analyst Intern",
    date: "28 Dec 2026",
    time: "10:00 AM",
    type: "Online",
    platform: "Google Meet",
    status: "Upcoming",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineering Intern",
    date: "30 Dec 2026",
    time: "2:00 PM",
    type: "Online",
    platform: "Microsoft Teams",
    status: "Upcoming",
  },
];

export default function Interviews() {
  return (
    <div className="interviews-page">
      <div className="welcome-section">
        <div>
          <h1>Interview Schedule</h1>
          <p>Stay prepared and keep track of your upcoming interviews.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="panel">
          <span>Total Interviews</span>
          <h2>8</h2>
        </div>

        <div className="panel">
          <span>Upcoming</span>
          <h2>{interviewList.length}</h2>
        </div>

        <div className="panel">
          <span>Completed</span>
          <h2>6</h2>
        </div>
      </div>

      <section className="interview-list">
        <h3>Upcoming Interviews</h3>

        {interviewList.map((interview) => (
          <article className="panel interview-card" key={interview.id}>
            <div className="interview-card-header">
              <div>
                <h3>{interview.company}</h3>
                <p>{interview.role}</p>
              </div>

              <span className="status-badge purple">
                {interview.status}
              </span>
            </div>

            <div className="interview-details">
              <span>
                <CalendarDays size={17} />
                {interview.date}
              </span>

              <span>
                <Clock size={17} />
                {interview.time}
              </span>

              <span>
                <Video size={17} />
                {interview.platform}
              </span>

              <span>
                <MapPin size={17} />
                {interview.type}
              </span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
