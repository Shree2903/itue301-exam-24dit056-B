
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParcelCard from "../components/ParcelCard";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

function MyParcelsPage() {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchParcels = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(
          "/parcels/my",
          { method: "GET" },
          token
        );

        setParcels(data.parcels || []);
      } catch (err) {
        if (err.status === 401) {
          logout();
          navigate("/");
          return;
        }

        setError("Unable to load your parcels. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchParcels();
  }, [token, logout, navigate]);

  
const handleCancel = async (trackingId) => {
  try {
    const selectedParcel = parcels.find(
      (parcel) => parcel.trackingId === trackingId
    );

    if (!selectedParcel) {
      return;
    }

    const data = await apiRequest(
      `/parcels/${selectedParcel._id}/cancel`,
      { method: "PATCH" },
      token
    );

    const updatedParcel = data.parcel;

    setParcels((previousParcels) =>
      previousParcels.map((parcel) =>
        parcel._id === updatedParcel._id
          ? updatedParcel
          : parcel
      )
    );
  } catch (err) {
    if (err.status === 401) {
      logout();
      navigate("/");
      return;
    }

    setError("Unable to cancel parcel. Please try again.");
  }
};


  const filteredParcels =
    filter === "all"
      ? parcels
      : parcels.filter((parcel) => parcel.status === filter);

  if (loading) {
    return <div className="page-container">Loading your parcels...</div>;
  }

  return (
    <div className="page-container">
      <h2>My Parcels</h2>

      <label htmlFor="statusFilter">Filter by Status:</label>

      <select
        id="statusFilter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="booked">Booked</option>
        <option value="in-transit">In Transit</option>
        <option value="out-for-delivery">Out for Delivery</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>

      {error && <p className="error">{error}</p>}

      {!error && filteredParcels.length === 0 && (
        <p>No parcels found.</p>
      )}

      {filteredParcels.map((parcel) => (
        <ParcelCard
          key={parcel._id}
          trackingId={parcel.trackingId}
          destinationCity={parcel.destinationCity}
          weightKg={parcel.weightKg}
          serviceType={parcel.serviceType}
          status={parcel.status}
          charge={parcel.charge}
          onCancel={handleCancel}
        />
      ))}
    </div>
  );
}

export default MyParcelsPage;
