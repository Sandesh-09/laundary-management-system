const GARMENT_TYPES = ["Shirt", "Pants", "Saree"];

function GarmentRow({ index, garment, onChange, onRemove, disableRemove }) {
  return (
    <div className="garment-row">
      <select
        value={garment.type}
        onChange={(event) => onChange(index, "type", event.target.value)}
      >
        {GARMENT_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={garment.quantity}
        onChange={(event) => onChange(index, "quantity", event.target.value)}
      />

      <button type="button" onClick={() => onRemove(index)} disabled={disableRemove}>
        Remove
      </button>
    </div>
  );
}

export default GarmentRow;
