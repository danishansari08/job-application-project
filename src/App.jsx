import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      status: "Selected",
      date: "25 Nov 2026",
    },
    {
      id: 2,
      company: "TCS",
      role: "Web Developer",
      status: "Applied",
      date: "20 Nov 2026",
    },
    {
      id: 3,
      company: "Infosys",
      role: "React Developer",
      status: "Rejected",
      date: "15 Nov 2026",
    },
    {
      id: 4,
      company: "Microsoft",
      role: "Software Engineer",
      status: "Applied",
      date: "10 Nov 2026",
    },
  ]);

  function addApplication(newApplication) {
    setApplications((prev) => [
      { ...newApplication, id: Date.now() },
      ...prev,
    ]);

    setActivePage("Applications");
  }

  function deleteApplication(id) {
    setApplications((prev) =>
      prev.filter((app) => app.id !== id)
    );
  }

  function updateApplication(updatedApplication) {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === updatedApplication.id
          ? updatedApplication
          : app
      )
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="main-content">
        <Navbar />

        {activePage === "Dashboard" && (
          <Dashboard applications={applications} />
        )}

        {activePage === "Applications" && (
          <Applications
            applications={applications}
            deleteApplication={deleteApplication}
            setActivePage={setActivePage}
            updateApplication={updateApplication}
          />
        )}

        {activePage === "Add Application" && (
          <AddApplication addApplication={addApplication} />
        )}
      </div>
    </div>
  );
}

export default App;