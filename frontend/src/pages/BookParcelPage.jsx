
import { useState } from "react";

function BookParcelPage() {
  const [originHub, setOriginHub] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [serviceType, setServiceType] = useState("standard");
  const [message, setMessage] = useState("");

  const estimatedCharge = Math.round(
    (50 + 20 * Number(weightKg)) *
    (serviceType === "express" ? 1.5 : 1)
  );

  const handleBooking = (e) => {
    e.preventDefault();

    if (Number(weightKg) <= 0) {
      setMessage("Please enter a valid parcel weight.");
      return;
    }

    setMessage(
      `Parcel booking details submitted successfully! Estimated charge: ₹${estimatedCharge}`
    );
  };

  return (
    <div className="form-container">
      <h2>Book a Parcel</h2>
      <p>Enter your parcel details to calculate delivery charges.</p>

      <form onSubmit={handleBooking}>
        <label>Origin Hub</label>
        <input
          type="text"
          placeholder="Enter origin hub"
          value={originHub}
          onChange={(e) => setOriginHub(e.target.value)}
          required
        />

        <label>Destination City</label>
        <input
          type="text"
          placeholder="Enter destination city"
          value={destinationCity}
          onChange={(e) => setDestinationCity(e.target.value)}
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          min="0.1"
          step="0.1"
          placeholder="Enter parcel weight"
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

        <h3>Estimated charge: ₹{estimatedCharge}</h3>

        <button type="submit">Book Parcel</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default BookParcelPage;
