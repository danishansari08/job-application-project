import { Trash2 } from "lucide-react";

function ApplicationCard({ application, deleteApplication }) {
  return (
    <div className="application-card">
      <div className="company-info">
        <div className="company-logo">
          {application.company.charAt(0)}
        </div>

        <div>
          <h3>{application.company}</h3>
          <p>{application.role}</p>
        </div>
      </div>

      <span className={`status ${application.status.toLowerCase()}`}>
        {application.status}
      </span>

      <p className="application-date">{application.date}</p>

      <button
        className="delete-btn"
        onClick={() => deleteApplication(application.id)}
        title="Delete application"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default ApplicationCard;