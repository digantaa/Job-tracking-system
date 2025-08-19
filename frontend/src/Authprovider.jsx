import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function Authprovider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username) => {
    setUser({ name: username }); // simple login
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
