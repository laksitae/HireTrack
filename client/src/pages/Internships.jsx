
import { useState } from "react";
import { Search, MapPin, Clock, ArrowUpRight } from "lucide-react";

const internshipList = [
  {
    id: 1,
    company: "Google",
    role: "Data Analyst Intern",
    location: "Bangalore, India",
    type: "Full-time",
    skills: ["Python", "SQL", "Data Analytics"],
    stipend: "₹30,000/month",
    color: "google",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineering Intern",
    location: "Hyderabad, India",
    type: "Full-time",
    skills: ["Java", "Python", "DSA"],
    stipend: "₹40,000/month",
    color: "microsoft",
  },
  {
    id: 3,
    company: "Amazon",
    role: "Business Analyst Intern",
    location: "Chennai, India",
    type: "Hybrid",
    skills: ["Excel", "SQL", "Analytics"],
    stipend: "₹25,000/month",
    color: "amazon",
  },
  {
    id: 4,
    company: "Adobe",
    role: "Data Science Intern",
    location: "Noida, India",
    type: "Remote",
    skills: ["Python", "Machine Learning", "Statistics"],
    stipend: "₹35,000/month",
    color: "adobe",
  },
];

export default function Internships() {
  const [search, setSearch] = useState("");

  const filteredInternships = internshipList.filter((internship) => {
    const searchText = search.toLowerCase();

    return (
      internship.company.toLowerCase().includes(searchText) ||
      internship.role.toLowerCase().includes(searchText) ||
      internship.skills.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <div className="internships-page">
      <div className="welcome-section">
        <div>
          <h1>Explore Internships</h1>
          <p>Discover opportunities that match your skills and interests.</p>
        </div>
      </div>

      <div className="internship-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search by company, role, or skill..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="internship-results">
        <h3>Available Opportunities ({filteredInternships.length})</h3>

        {filteredInternships.length === 0 ? (
          <div className="panel">
            <p>No internships match your search.</p>
          </div>
        ) : (
          <div className="internship-grid">
            {filteredInternships.map((internship) => (
              <article className="panel internship-card" key={internship.id}>
                <div className="internship-card-top">
                  <div className={`company-logo ${internship.color}`}>
                    {internship.company.charAt(0)}
                  </div>
                  <span className="internship-type">{internship.type}</span>
                </div>

                <h3>{internship.role}</h3>
                <p className="company-name">{internship.company}</p>

                <div className="internship-meta">
                  <span><MapPin size={15} /> {internship.location}</span>
                  <span><Clock size={15} /> {internship.stipend}</span>
                </div>

                <div className="skill-tags">
                  {internship.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <button
                  className="primary-button internship-button"
                  onClick={() =>
                    alert("Opportunity details and applications will be connected to the backend in a later step.")
                  }
                >
                  View Opportunity <ArrowUpRight size={17} />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
