import { useEffect, useState } from "react";
import { fetchOrders, updateOrderStatus } from "../api";

const STATUS_OPTIONS = ["ALL", "RECEIVED", "PROCESSING", "READY", "DELIVERED"];
const NEXT_STATUS_MAP = {
  RECEIVED: "PROCESSING",
  PROCESSING: "READY",
  READY: "DELIVERED",
  DELIVERED: null,
};

function OrdersListPage({ refreshKey, onStatusUpdated }) {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const loadOrders = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchOrders({
        status: statusFilter === "ALL" ? "" : statusFilter,
      });
      setOrders(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [statusFilter, refreshKey]);

  const handleStatusUpdate = async (order) => {
    const nextStatus = NEXT_STATUS_MAP[order.status];

    if (!nextStatus) {
      return;
    }

    setActionError("");

    try {
      await updateOrderStatus(order.orderId, nextStatus);
      await loadOrders();
      onStatusUpdated();
    } catch (requestError) {
      setActionError(requestError.message);
    }
  };

  return (
    <section className="card">
      <div className="section-header">
        <h2>Orders List</h2>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {loading ? <p>Loading orders...</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
      {actionError ? <p className="error-message">{actionError}</p> : null}

      {!loading && orders.length === 0 ? <p>No orders found.</p> : null}

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.orderId} className="order-item">
            <div className="order-item-header">
              <div>
                <strong>{order.customerName}</strong>
                <p>{order.phone}</p>
                <p>{order.orderId}</p>
              </div>
              <div>
                <span className="status-badge">{order.status}</span>
                <p>Total: ${order.total}</p>
              </div>
            </div>

            <ul>
              {order.garments.map((garment, index) => (
                <li key={`${garment.type}-${index}`}>
                  {garment.type} x {garment.quantity} = ${garment.lineTotal}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleStatusUpdate(order)}
              disabled={!NEXT_STATUS_MAP[order.status]}
            >
              {NEXT_STATUS_MAP[order.status]
                ? `Move to ${NEXT_STATUS_MAP[order.status]}`
                : "Delivered"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrdersListPage;
