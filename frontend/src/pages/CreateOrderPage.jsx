import { useState } from "react";
import { createOrder } from "../api";
import GarmentRow from "../components/GarmentRow";

const emptyGarment = () => ({ type: "Shirt", quantity: 1 });

const initialForm = {
  customerName: "",
  phone: "",
  garments: [emptyGarment()],
};

function CreateOrderPage({ onOrderCreated }) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFieldChange = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleGarmentChange = (index, field, value) => {
    setForm((current) => ({
      ...current,
      garments: current.garments.map((garment, garmentIndex) =>
        garmentIndex === index
          ? {
              ...garment,
              [field]: field === "quantity" ? Number(value) || 1 : value,
            }
          : garment
      ),
    }));
  };

  const addGarment = () => {
    setForm((current) => ({
      ...current,
      garments: [...current.garments, emptyGarment()],
    }));
  };

  const removeGarment = (index) => {
    setForm((current) => ({
      ...current,
      garments: current.garments.filter((_, garmentIndex) => garmentIndex !== index),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const payload = {
        customerName: form.customerName,
        phone: form.phone,
        garments: form.garments.map((garment) => ({
          type: garment.type,
          quantity: Number(garment.quantity),
        })),
      };

      const order = await createOrder(payload);
      setMessage(`Order created successfully. Order ID: ${order.orderId}`);
      setForm(initialForm);
      onOrderCreated();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Create Order</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Customer Name
          <input
            type="text"
            value={form.customerName}
            onChange={(event) => handleFieldChange("customerName", event.target.value)}
            placeholder="Enter customer name"
          />
        </label>

        <label>
          Phone
          <input
            type="text"
            value={form.phone}
            onChange={(event) => handleFieldChange("phone", event.target.value)}
            placeholder="10-digit phone number"
          />
        </label>

        <div>
          <div className="section-header">
            <h3>Garments</h3>
            <button type="button" onClick={addGarment}>
              Add Garment
            </button>
          </div>

          <div className="garment-list">
            {form.garments.map((garment, index) => (
              <GarmentRow
                key={`${garment.type}-${index}`}
                index={index}
                garment={garment}
                onChange={handleGarmentChange}
                onRemove={removeGarment}
                disableRemove={form.garments.length === 1}
              />
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Order"}
        </button>
      </form>

      {message ? <p className="success-message">{message}</p> : null}
      {error ? <p className="error-message">{error}</p> : null}
    </section>
  );
}

export default CreateOrderPage;
