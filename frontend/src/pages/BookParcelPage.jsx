
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

function BookParcelPage() {
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const estimatedCharge = Math.round(
    (50 + 20 * Number(weightKg)) *
    (serviceType === "express" ? 1.5 : 1)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setTrackingId("");

      const data = await apiRequest(
        "/parcels",
        {
          method: "POST",
          body: JSON.stringify({
            originHub,
            destinationCity,
            weightKg: Number(weightKg),
            serviceType
          })
        },
        token
      );

      setTrackingId(data.parcel.trackingId);

      setOriginHub("");
      setDestinationCity("");
      setWeightKg("");
      setServiceType("standard");
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate("/");
        return;
      }

      setError("Unable to book parcel. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Book a Parcel</h2>
      <p>Enter your parcel details below.</p>

      <form onSubmit={handleSubmit}>
        <label>Origin Hub</label>
        <input
          type="text"
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          required
        />

        <label>Destination City</label>
        <input
          type="text"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          step="0.1"
          value={weightKg}
          onChange={(e) => setWeightKg(e.target.value)}
          required
        />

        <label>Service Type</label>
        <select
          value={serviceType}
          onChange={(e) => setServiceType(e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </select>

        <h3>Estimated Charge: ₹{estimatedCharge}</h3>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Parcel"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {trackingId && (
        <div>
          <h3>Parcel Booked Successfully!</h3>
          <p>Your Tracking ID: <strong>{trackingId}</strong></p>
        </div>
      )}
    </div>
  );
}

export default BookParcelPage;
