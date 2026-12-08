
import { useState } from "react";
import ParcelCard from "../components/ParcelCard";

function MyParcelsPage() {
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
      status: "delivered",
      charge: 70
    }
  ]);

  const handleCancel = (trackingId) => {
    setParcels((previousParcels) =>
      previousParcels.map((parcel) =>
        parcel.trackingId === trackingId
          ? { ...parcel, status: "cancelled" }
          : parcel
      )
    );
  };

  return (
    <div className="page-container">
      <h2>My Parcels</h2>
      <p>View and manage your parcel bookings.</p>

      {parcels.length === 0 ? (
        <p>No parcels found.</p>
      ) : (
        parcels.map((parcel) => (
          <ParcelCard
            key={parcel.trackingId}
            trackingId={parcel.trackingId}
            destinationCity={parcel.destinationCity}
            weightKg={parcel.weightKg}
            serviceType={parcel.serviceType}
            status={parcel.status}
            charge={parcel.charge}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyParcelsPage;
