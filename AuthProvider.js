import React, { createContext, useContext, useEffect, useState } from "react";
import API from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  /* =====================
     LOGIN (BACKEND)
  ===================== */
  const login = async (email, password) => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      setUser(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));

      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data || "Login failed"
      };
    }
  };

  /* =====================
     SIGNUP (BACKEND)
  ===================== */
  const signup = async ({ name, email, password }) => {
    try {
      await API.post("/auth/signup", {
        name,
        email,
        password
      });

      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data || "Signup failed"
      };
    }
  };

  /* =====================
     LOGOUT
  ===================== */
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, signup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
