import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Users</h3>
          <p>124 Active Users</p>
        </div>

        <div className="card">
          <h3>Revenue</h3>
          <p>$12,430</p>
        </div>

        <div className="card">
          <h3>Orders</h3>
          <p>56 Orders Today</p>
        </div>

      </div>

      <div className="dashboard-nav">
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
      </div>

      <Outlet />

    </div>
  );
}

export default Dashboard;