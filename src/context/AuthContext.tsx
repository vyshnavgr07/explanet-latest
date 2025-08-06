import { createContext, useContext, useState, useEffect } from "react";

// Create Context
export const AuthContext = createContext();

// Custom Hook
export const useAuthContext = () => useContext(AuthContext);

// Provider
export const AuthContextProvider = ({ children }) => {
  // Load from localStorage if exists
  const storedUser = JSON.parse(localStorage.getItem("user"));
  
  const [user, setUser] = useState(storedUser || null);
  const [role, setRole] = useState(storedUser?.role || null);

  // Update localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, setUser, role, setRole }}>
      {children}
    </AuthContext.Provider>
  );
};
