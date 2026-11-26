import { useState } from "react";
import ApplicationCard from "../components/ApplicationCard";
import { Search, Plus } from "lucide-react";

function Applications({
  applications,
  deleteApplication,
  setActivePage,
}) {
  const [search, setSearch] = useState("");

  const filteredApplications = applications.filter((app) =>
    `${app.company} ${app.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="section-header">
        <div>
          <h1>My Applications</h1>
          <p>Manage and track all your job applications.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setActivePage("Add Application")}
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>

      <div className="search-filter">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="applications-list">
        {filteredApplications.length > 0 ? (
          filteredApplications.map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              deleteApplication={deleteApplication}
            />
          ))
        ) : (
          <div className="empty-state">
            No applications found.
          </div>
        )}
      </div>
    </div>
  );
}

export default Applications;
