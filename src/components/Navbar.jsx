import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (
    !user ||
    location.pathname === "/login" ||
    location.pathname === "/signup"
  ) {
    return null;
  }

  const homePath =
    user.role === "student" ? "/student" : "/instructor";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      <Link to={homePath} className="text-xl font-bold text-indigo-600">
        GyanSetu
      </Link>

      <div className="flex items-center gap-6 text-sm font-medium">
        {user.role === "student" && (
          <>
            <Link to="/student">Dashboard</Link>
            <Link to="/courses">Browse Courses</Link>
          </>
        )}

        {user.role === "instructor" && (
          <>
            <Link to="/instructor">Dashboard</Link>
            <Link to="/instructor/create">Create Course</Link>
          </>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
