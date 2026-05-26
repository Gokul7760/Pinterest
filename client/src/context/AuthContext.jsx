import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("zuntra_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [booting, setBooting] = useState(Boolean(localStorage.getItem("zuntra_token")));

  useEffect(() => {
    if (!localStorage.getItem("zuntra_token")) return;

    api.me()
      .then(({ user: freshUser }) => {
        setUser(freshUser);
        localStorage.setItem("zuntra_user", JSON.stringify(freshUser));
      })
      .catch(() => logout())
      .finally(() => setBooting(false));
  }, []);

  function persist(auth) {
    localStorage.setItem("zuntra_token", auth.token);
    localStorage.setItem("zuntra_user", JSON.stringify(auth.user));
    setUser(auth.user);
  }

  async function login(payload) {
    persist(await api.login(payload));
  }

  async function register(payload) {
    persist(await api.register(payload));
  }

  function logout() {
    localStorage.removeItem("zuntra_token");
    localStorage.removeItem("zuntra_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, booting, login, register, logout, setUser }), [user, booting]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
