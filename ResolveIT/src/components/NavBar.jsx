import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../auth.jsx";

const LINKS = {
  guest: [["/login", "Login"], ["/register", "Register"]],
  user: [["/dashboard", "Dashboard"], ["/submit", "Submit Complaint"], ["/my-complaints", "My Complaints"]],
  admin: [["/admin", "Dashboard"], ["/admin/complaints", "Complaints"], ["/admin/users", "Users"]],
};

export default function NavBar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">ResolveIT</Link>
        <button type="button" className="navbar-toggler" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-md-center">
            {LINKS[user?.role ?? "guest"].map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink className="nav-link" to={to} end onClick={() => setOpen(false)}>{label}</NavLink>
              </li>
            ))}
            {user && (
              <li className="nav-item ms-md-3">
                <button type="button" className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                  Logout ({user.full_name})
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
