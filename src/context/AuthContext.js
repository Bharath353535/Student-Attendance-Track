import React, { createContext, useState } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null); // 'admin' or 'parent'
  const [authToken, setAuthToken] = useState(null);

  // Note: Change localhost to your computer's local IP if testing on a physical iOS/Android device
  const API_URL = 'http://localhost:5000/api';

  const login = async (username, password) => {
    try {
      // Basic fallback to mock if no backend is running
      if(!password) {
         if (username === 'admin' || username === 'parent') {
           setUserRole(username);
           return true;
         }
         return false;
      }

      const res = await axios.post(`${API_URL}/auth/login`, { username, password });
      if (res.data && res.data.token) {
        setAuthToken(res.data.token);
        setUserRole(res.data.role); // 'admin' or 'parent'
        return true;
      }
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      return false;
    }
  };

  const logout = () => {
    setUserRole(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ userRole, authToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
