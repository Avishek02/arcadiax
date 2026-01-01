import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
export default function useAuthGuard() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  useEffect(() => {
    if (!loading && !user) nav("/login", { replace: true, state: { from: loc.pathname } });
  }, [user, loading, nav, loc]);
  return { user, loading };
}
