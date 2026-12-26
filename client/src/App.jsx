import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import DashboardLayout from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Calendar from "./pages/Calendar";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

import "./App.css";

const initialApplications = [
  {
    id: 1,
    company: "Google",
    role: "React Developer",
    date: "2026-12-25",
    status: "Interview",
  },
   {
    id: 2,
    company: "Microsoft",
    role: "Frontend Developer",
    date: "2026-12-24",
    status: "Applied",
  },
    {
    id: 3,
    company: "Amazon",
    role: "Frontend Developer",
    date: "2026-12-23",
    status: "Rejected",
  },
];
function App() {
  const [applications, setApplications] = useState(initialApplications);

  return (
    <Routes>
      <Route element={<DashboardLayout 
      applications={applications}
      setApplications={setApplications}
      />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
