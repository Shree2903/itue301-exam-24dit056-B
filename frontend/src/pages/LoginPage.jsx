
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    if (password !== "123456") {
      setError("Invalid demo password. Use 123456");
      return;
    }

    const customerData = {
      name: email.split("@")[0],
      email: email
    };

    login(customerData, "demo-token", role);

    if (role === "agent") {
      navigate("/agent");
    } else {
      navigate("/my-parcels");
    }
  };

  return (
    <div className="form-container">
      <h2>SwiftParcel Login</h2>
      <p>Login to book and track your parcels.</p>

      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Demo Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="customer">Customer</option>
          <option value="agent">Agent</option>
        </select>

        <button type="submit">Login</button>
      </form>

      {error && <p className="error">{error}</p>}

      <p>Demo password: 123456</p>
      <p>Choose Customer or Agent to test different dashboards.</p>
    </div>
  );
}

export default LoginPage;
