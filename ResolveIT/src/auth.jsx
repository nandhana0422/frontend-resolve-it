import { createContext, useContext, useEffect, useState } from "react";

import { api, getToken, setToken } from "./api.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export const homePath = (user) => (user.role === "admin" ? "/admin" : "/dashboard");

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    const expired = () => setUser(null);
    window.addEventListener("auth:expired", expired);
    if (getToken()) {
      api("/me/")
        .then(setUser)
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
    return () => window.removeEventListener("auth:expired", expired);
  }, []);

  async function login(email, password) {
    const data = await api("/login/", { method: "POST", body: { email, password } });
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    await api("/logout/", { method: "POST" }).catch(() => {});
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
}
