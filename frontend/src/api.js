const BASE_URL = "http://localhost:5000";

const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

export const createOrder = async (payload) => {
  const response = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return handleResponse(response);
};

export const fetchOrders = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.status) {
    params.append("status", filters.status);
  }

  if (filters.customerName) {
    params.append("customerName", filters.customerName);
  }

  if (filters.phone) {
    params.append("phone", filters.phone);
  }

  const query = params.toString();
  const response = await fetch(
    `${BASE_URL}/api/orders${query ? `?${query}` : ""}`
  );

  return handleResponse(response);
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await fetch(`${BASE_URL}/api/orders/${orderId}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  return handleResponse(response);
};

export const fetchDashboard = async () => {
  const response = await fetch(`${BASE_URL}/api/dashboard`);
  return handleResponse(response);
};
