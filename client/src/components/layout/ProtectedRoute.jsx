import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AppLayout from "./AppLayout";

const roleHome = {
  user: "/dashboard",
  agent: "/agent",
  admin: "/admin",
};

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <p className="font-mono text-sm text-ink-soft">Loading registry…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={roleHome[user.role] || "/login"} replace />;
  }

  return <AppLayout>{children}</AppLayout>;
};

export default ProtectedRoute;
