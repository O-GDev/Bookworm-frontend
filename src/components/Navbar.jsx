import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpen, LogOut, PlusCircle, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Bookworm home">
          <span className="brand-icon">
            <BookOpen size={18} />
          </span>
          <span>Bookworm</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <BookOpen size={16} />
            <span>Feed</span>
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/create" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                <PlusCircle size={16} />
                <span>Add book</span>
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                <UserRound size={16} />
                <span>Profile</span>
              </NavLink>
              <div className="nav-user">
                <img
                  className="avatar"
                  src={user?.profileImage || `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${encodeURIComponent(user?.username || "user")}`}
                  alt={user?.username || "User avatar"}
                />
                <span className="nav-username">{user?.username}</span>
                <button className="btn btn-ghost btn-sm" onClick={handleLogout} type="button">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                Log in
              </NavLink>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
