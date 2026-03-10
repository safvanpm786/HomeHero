import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null means not logged in
  
  // mock user types: 'customer', 'provider'
  
  const login = (email, password, role) => {
    // Mock login logic
    setUser({
      id: 'mock-id-123',
      name: email.split('@')[0],
      email,
      role: role || 'customer',
      avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=2563eb&color=fff`
    });
  };

  const register = (email, password, role, name) => {
    // Mock register logic
    setUser({
      id: `mock-id-${Date.now()}`,
      name,
      email,
      role,
      avatar: `https://ui-avatars.com/api/?name=${name}&background=10b981&color=fff`
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
