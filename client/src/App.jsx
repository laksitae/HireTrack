
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Internships from "./pages/Internships";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";
import Login from "./pages/Login";

function SimplePage({ title }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p>This section will be developed in the next stage.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div className="panel">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/profile" element={<SimplePage title="My Profile" />} />
          <Route path="/settings" element={<SimplePage title="Settings" />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
