
import { Bell, Search } from "lucide-react";

export default function Header({ title }) {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h2>{title}</h2>
        <p>Manage your internship journey in one place.</p>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">LE</div>
          <div className="user-info">
            <strong>Laksita</strong>
            <span>Student</span>
          </div>
        </div>
      </div>
    </header>
  );
}
