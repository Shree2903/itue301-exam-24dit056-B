
import { useState } from "react";
import ParcelCard from "../components/ParcelCard";

function AgentPanel() {
  const [parcels, setParcels] = useState([
    {
      trackingId: "SP1001",
      destinationCity: "Ahmedabad",
      weightKg: 2,
      serviceType: "express",
      status: "booked",
      charge: 135
    },
    {
      trackingId: "SP1002",
      destinationCity: "Mumbai",
      weightKg: 3,
      serviceType: "standard",
      status: "in-transit",
      charge: 110
    },
    {
      trackingId: "SP1003",
      destinationCity: "Surat",
      weightKg: 1,
      serviceType: "standard",
      status: "out-for-delivery",
      charge: 70
    }
  ]);

  const updateStatus = (trackingId, newStatus) => {
    setParcels((previousParcels) =>
      previousParcels.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: newStatus }
          : parcel
      )
    );
  };

  return (
    <div className="page-container">
      <h2>Agent Dashboard</h2>
      <p>Manage parcel delivery status.</p>

      {parcels.map((parcel) => (
        <div key={parcel.trackingId}>
          <ParcelCard
            trackingId={parcel.trackingId}
            destinationCity={parcel.destinationCity}
            weightKg={parcel.weightKg}
            serviceType={parcel.serviceType}
            status={parcel.status}
            charge={parcel.charge}
            onCancel={() => {}}
          />

          <label>Update Parcel Status</label>

          <select
            value={parcel.status}
            onChange={(e) =>
              updateStatus(parcel.trackingId, e.target.value)
            }
          >
            <option value="booked">Booked</option>
            <option value="in-transit">In Transit</option>
            <option value="out-for-delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AgentPanel;
