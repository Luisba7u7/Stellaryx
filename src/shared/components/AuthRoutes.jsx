import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

function AuthLoading() {
  return (
    <main className="auth-loading">
      <span className="spinner">Revisando tu sesion...</span>
    </main>
  );
}

export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthLoading />;
  if (!user) {
    return <Navigate to="/iniciar-sesion" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export function GuestOnly() {
  const { user, loading } = useAuth();

  if (loading) return <AuthLoading />;
  return user ? <Navigate to="/" replace /> : <Outlet />;
}
