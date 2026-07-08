import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("ccr_user");
    const storedToken = localStorage.getItem("ccr_token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (data) => {
    const { token, ...userInfo } = data;
    localStorage.setItem("ccr_token", token);
    localStorage.setItem("ccr_user", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    persistSession(res.data.data);
    return res.data.data;
  };

  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    persistSession(res.data.data);
    return res.data.data;
  };

  const logout = () => {
    localStorage.removeItem("ccr_token");
    localStorage.removeItem("ccr_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
