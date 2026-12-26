
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout() {
  const location = useLocation();

  const pageTitles = {
    "/": "Dashboard",
    "/internships": "Internships",
    "/applications": "My Applications",
    "/interviews": "Interviews",
    "/profile": "My Profile",
    "/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "HireTrack";

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Header title={title} />

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
