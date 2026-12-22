
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div className="dashboard-content">

      <section className="welcome-section">
        <h1>Welcome to CampusTrack!</h1>
        <p>
          Organize your learning, track your progress,
          and achieve your goals.
        </p>
      </section>

      <section className="cards-container">

        <DashboardCard
          title="Total Tasks"
          value="12"
          description="Tasks to manage"
        />

        <DashboardCard
          title="DSA Problems"
          value="45"
          description="Problems solved"
        />

        <DashboardCard
          title="Study Hours"
          value="20"
          description="Hours this week"
        />

        <DashboardCard
          title="Applications"
          value="5"
          description="Placement applications"
        />

      </section>

    </div>
  );
}

export default Dashboard;
