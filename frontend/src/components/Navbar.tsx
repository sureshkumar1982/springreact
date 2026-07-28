import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
      <Link to="/" className="text-lg font-bold text-indigo-600">
        ⚡ SpringReact
      </Link>

      <div className="flex items-center gap-4 text-sm">
        {isAuthenticated ? (
          <>
            <span className="text-slate-600">Hi, {user?.fullName}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 transition"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-slate-600 hover:text-indigo-600">
              Log in
            </Link>
            <Link
              to="/register"
              className="px-3 py-1.5 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
