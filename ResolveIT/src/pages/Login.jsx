import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";

import { homePath, useAuth } from "../auth.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // After a successful login this sends each role to its own dashboard.
  if (user) return <Navigate to={homePath(user)} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login(email, password);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 420 }}>
      <div className="card-body p-4">
        <h1 className="h4 mb-3">Login</h1>
        {location.state?.registered && <div className="alert alert-success">Account created. Please log in.</div>}
        <ErrorAlert message={error} />
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input className="form-control" id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-control" id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className="btn btn-primary w-100" disabled={busy}>{busy ? "Signing in..." : "Login"}</button>
        </form>
        <p className="small mt-3 mb-0">New here? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
}
