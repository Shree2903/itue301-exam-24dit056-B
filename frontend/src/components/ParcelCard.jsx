
function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel
}) {
  const statusColors = {
    booked: "#2563eb",
    "in-transit": "#ea580c",
    "out-for-delivery": "#9333ea",
    delivered: "#16a34a",
    cancelled: "#6b7280"
  };

  return (
    <div className="parcel-card">
      <h3>Tracking ID: {trackingId}</h3>

      <p>Destination City: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>Service Type: {serviceType}</p>
      <p>Charge: ₹{charge}</p>

      {serviceType === "express" && (
        <span className="express-tag">EXPRESS</span>
      )}

      <p>
        Status:{" "}
        <span
          className="status-badge"
          style={{
            backgroundColor: statusColors[status] || "#6b7280",
            color: "white"
          }}
        >
          {status}
        </span>
      </p>

      {status === "booked" && (
        <button onClick={() => onCancel(trackingId)}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default ParcelCard;
