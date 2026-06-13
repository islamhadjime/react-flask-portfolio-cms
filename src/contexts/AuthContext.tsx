import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { adminLogin, adminLogout, adminMe } from "@/lib/api";

interface AuthContextType {
  authenticated: boolean;
  username: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminMe()
      .then((data) => {
        setAuthenticated(data.authenticated);
        setUsername(data.username ?? null);
      })
      .catch(() => {
        setAuthenticated(false);
        setUsername(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (user: string, password: string) => {
    const data = await adminLogin(user, password);
    setAuthenticated(true);
    setUsername(data.username);
  };

  const logout = async () => {
    await adminLogout();
    setAuthenticated(false);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ authenticated, username, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
