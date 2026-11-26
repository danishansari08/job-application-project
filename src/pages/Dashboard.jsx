import StatsCard from "../components/StatsCard";
import ApplicationCard from "../components/ApplicationCard";
import {
  BriefcaseBusiness,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

function Dashboard({ applications }) {
  const total = applications.length;
  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;
  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;
  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="page-container">
      <section className="welcome-banner">
        <div>
          <h1>Welcome Back! 👋</h1>
          <p>Track your job applications and grow your career.</p>
        </div>

        <BriefcaseBusiness size={60} />
      </section>

      <div className="stats-grid">
        <StatsCard
          title="Total Applications"
          value={total}
          icon={<BriefcaseBusiness size={22} />}
          color="purple"
        />

        <StatsCard
          title="Selected"
          value={selected}
          icon={<CheckCircle size={22} />}
          color="green"
        />

        <StatsCard
          title="Applied"
          value={applied}
          icon={<Clock size={22} />}
          color="orange"
        />

        <StatsCard
          title="Rejected"
          value={rejected}
          icon={<XCircle size={22} />}
          color="red"
        />
      </div>

      <section className="content-section">
        <div className="section-header">
          <h2>Recent Applications</h2>
        </div>

        <div className="applications-list">
          {applications.slice(0, 5).map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              deleteApplication={() => {}}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;