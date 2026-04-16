import { useEffect, useState } from "react";
import { fetchDashboard } from "../api";

function DashboardPage({ refreshKey }) {
  const [dashboard, setDashboard] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    ordersPerStatus: {
      RECEIVED: 0,
      PROCESSING: 0,
      READY: 0,
      DELIVERED: 0,
    },
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchDashboard();
        setDashboard(data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [refreshKey]);

  return (
    <section className="card">
      <h2>Dashboard</h2>

      {loading ? <p>Loading dashboard...</p> : null}
      {error ? <p className="error-message">{error}</p> : null}

      <div className="stats-grid">
        <div className="stat-box">
          <h3>Total Orders</h3>
          <p>{dashboard.totalOrders}</p>
        </div>

        <div className="stat-box">
          <h3>Total Revenue</h3>
          <p>${dashboard.totalRevenue}</p>
        </div>
      </div>

      <div className="status-grid">
        {Object.entries(dashboard.ordersPerStatus).map(([status, count]) => (
          <div key={status} className="stat-box">
            <h3>{status}</h3>
            <p>{count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DashboardPage;
