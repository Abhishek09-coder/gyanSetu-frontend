import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const HomeRedirect = () => {
  const { user, authLoading } = useContext(AuthContext);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 font-medium">
          Loading...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === "student" ? (
    <Navigate to="/student" replace />
  ) : (
    <Navigate to="/instructor" replace />
  );
};

export default HomeRedirect;
