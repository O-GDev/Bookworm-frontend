import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("bw_token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("bw_user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function verify() {
      if (!token) {
        if (active) setLoading(false);
        return;
      }
      try {
        const data = await apiRequest("/auth/me", { token });
        if (!active) return;
        setUser(data.user);
        localStorage.setItem("bw_user", JSON.stringify(data.user));
      } catch {
        if (!active) return;
        setToken("");
        setUser(null);
        localStorage.removeItem("bw_token");
        localStorage.removeItem("bw_user");
      } finally {
        if (active) setLoading(false);
      }
    }
    verify();
    return () => {
      active = false;
    };
  }, [token]);

  const login = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("bw_token", nextToken);
    localStorage.setItem("bw_user", JSON.stringify(nextUser));
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("bw_token");
    localStorage.removeItem("bw_user");
  };

  const value = useMemo(
    () => ({ token, user, loading, login, logout, isAuthenticated: !!token && !!user }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
