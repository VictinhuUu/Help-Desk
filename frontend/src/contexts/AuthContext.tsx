import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "@/types";
import { authService } from "@/services/auth";

interface AuthCtx {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: any) => Promise<void>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("tf_access");
    if (!token) { setLoading(false); return; }
    authService.me().then(setUser).catch(() => {
      localStorage.removeItem("tf_access");
      localStorage.removeItem("tf_refresh");
    }).finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authService.login(email, password);
    localStorage.setItem("tf_access", res.accessToken);
    localStorage.setItem("tf_refresh", res.refreshToken);
    setUser(res.user);
  }, []);

  const register = useCallback(async (payload: any) => {
    const res = await authService.register(payload);
    localStorage.setItem("tf_access", res.accessToken);
    localStorage.setItem("tf_refresh", res.refreshToken);
    setUser(res.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("tf_access");
    localStorage.removeItem("tf_refresh");
    setUser(null);
    window.location.href = "/login";
  }, []);

  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
}
