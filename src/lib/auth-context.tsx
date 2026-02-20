import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { authAPI } from "./api";

export type UserRole = "citizen" | "officer" | "admin";

export interface User {
  _id: string;
  id: string;
  name: string;
  role: UserRole;
  email: string;
  department?: string;
  aadhaar?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  loginDemo: (role: UserRole) => Promise<void>;
  register: (payload: { name: string; email: string; password: string; phone?: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_CREDENTIALS: Record<UserRole, { email: string; password: string }> = {
  citizen: { email: "rajesh@example.com", password: "citizen123" },
  officer: { email: "officer.water@janraksha.gov.in", password: "officer123" },
  admin: { email: "admin@janraksha.gov.in", password: "admin123" },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("janraksha_token");
    if (savedToken) {
      setToken(savedToken);
      authAPI.me()
        .then((data) => {
          const u = data.user;
          setUser({ ...u, id: u._id });
        })
        .catch(() => {
          localStorage.removeItem("janraksha_token");
          setToken(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await authAPI.login(email, password);
    localStorage.setItem("janraksha_token", data.token);
    setToken(data.token);
    setUser({ ...data.user, id: data.user._id });
  }, []);

  const loginDemo = useCallback(async (role: UserRole) => {
    const creds = DEMO_CREDENTIALS[role];
    await login(creds.email, creds.password);
  }, [login]);

  const register = useCallback(async (payload: { name: string; email: string; password: string; phone?: string }) => {
    const data = await authAPI.register(payload);
    localStorage.setItem("janraksha_token", data.token);
    setToken(data.token);
    setUser({ ...data.user, id: data.user._id });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("janraksha_token");
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, loginDemo, register, logout, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
