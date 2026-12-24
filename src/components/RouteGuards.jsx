import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/auth";
import { safePath } from "../lib/validation";
import Loading from "./Loading";

export function RequireAuth() {
  const { user, loading } = useAuth();
  const { pathname, search } = useLocation();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" state={{ from: pathname + search }} replace />;
  return <Outlet />;
}

/** Sends people who are logged in on to the page they wanted. */
export function GuestOnly() {
  const { user, loading } = useAuth();
  const { state } = useLocation();
  if (loading) return <Loading />;
  if (user) return <Navigate to={safePath(state?.from, "/my-profile")} replace />;
  return <Outlet />;
}
