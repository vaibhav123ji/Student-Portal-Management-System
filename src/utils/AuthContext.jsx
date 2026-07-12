import { createContext, useContext, useEffect, useState } from "react";
import { fakeApi } from "../api/fakeApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("spms_user");

    if (stored) {
      setUser(JSON.parse(stored));
    }

    setLoading(false);
  }, []);

  async function login(email, password) {
    const user = await fakeApi.login(email, password);

    const { password: _pw, ...safeUser } = user;

    localStorage.setItem("spms_user", JSON.stringify(safeUser));
    setUser(safeUser);

    return safeUser;
  }

  function logout() {
    localStorage.removeItem("spms_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}