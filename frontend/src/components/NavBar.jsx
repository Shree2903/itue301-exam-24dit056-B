
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { customer, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>SwiftParcel</h2>

      <div className="nav-links">
        {customer ? (
          <>
            {role === "customer" && (
              <>
                <Link to="/book">Book Parcel</Link>
                <Link to="/my-parcels">My Parcels</Link>
              </>
            )}

            {role === "agent" && (
              <Link to="/agent">Agent Panel</Link>
            )}

            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
