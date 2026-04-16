import { useState } from "react";
import CreateOrderPage from "./pages/CreateOrderPage";
import OrdersListPage from "./pages/OrdersListPage";
import DashboardPage from "./pages/DashboardPage";

const PAGES = [
  { key: "create", label: "Create Order" },
  { key: "orders", label: "Orders List" },
  { key: "dashboard", label: "Dashboard" },
];

function App() {
  const [activePage, setActivePage] = useState("create");
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshData = () => {
    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Mini Laundry Order Management System</h1>
        <nav className="nav-tabs">
          {PAGES.map((page) => (
            <button
              key={page.key}
              type="button"
              className={activePage === page.key ? "active-tab" : ""}
              onClick={() => setActivePage(page.key)}
            >
              {page.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="page-container">
        {activePage === "create" ? <CreateOrderPage onOrderCreated={refreshData} /> : null}
        {activePage === "orders" ? (
          <OrdersListPage refreshKey={refreshKey} onStatusUpdated={refreshData} />
        ) : null}
        {activePage === "dashboard" ? <DashboardPage refreshKey={refreshKey} /> : null}
      </main>
    </div>
  );
}

export default App;
