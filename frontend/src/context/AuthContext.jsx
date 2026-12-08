
import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  const login = useCallback((customerData, userToken, userRole) => {
    setCustomer(customerData);
    setToken(userToken);
    setRole(userRole);
  }, []);

  const logout = useCallback(() => {
    setCustomer(null);
    setToken(null);
    setRole(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        customer,
        token,
        role,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
