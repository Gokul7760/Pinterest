import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

function makeLocalUser(payload) {
  const email = payload.email.trim().toLowerCase();
  const fallbackName = email.split("@")[0] || "Zuntra User";
  const username = (payload.username || fallbackName).toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 18);

  return {
    id: `local-${Date.now()}`,
    name: payload.name?.trim() || fallbackName,
    username: username || `user${Date.now()}`,
    email,
    bio: "Exploring visual ideas on Zuntra.",
    avatar: ""
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("zuntra_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [booting, setBooting] = useState(Boolean(localStorage.getItem("zuntra_token")));

  useEffect(() => {
    const token = localStorage.getItem("zuntra_token");
    if (!token) return;

    if (token.startsWith("local-")) {
      setBooting(false);
      return;
    }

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
    try {
      persist(await api.login(payload));
    } catch (_error) {
      const user = makeLocalUser(payload);
      persist({ token: `local-${user.id}`, user });
    }
  }

  async function register(payload) {
    try {
      persist(await api.register(payload));
    } catch (_error) {
      const user = makeLocalUser(payload);
      persist({ token: `local-${user.id}`, user });
    }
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
