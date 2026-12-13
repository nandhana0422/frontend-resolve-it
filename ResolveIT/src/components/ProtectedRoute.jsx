import { Navigate } from "react-router-dom";

import { homePath, useAuth } from "../auth.jsx";
import Loading from "./Loading.jsx";

// This only controls what is shown. The real permission checks are in Django.
export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={homePath(user)} replace />;
  return children;
}
