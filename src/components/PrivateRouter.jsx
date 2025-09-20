import { Navigate, Outlet } from "react-router-dom";

function PrivateRouter() {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRouter;
