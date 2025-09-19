/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";
import { useAuth } from "./authProvider";
import { Header } from "../../layout/header";

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  const sessionActive = sessionStorage.getItem("session") === "active";

  if (!isAuthenticated || !sessionActive) {
    // Redirect to login with the intended path
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Header />
      {children}
    </>
  );
};
