import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { api } from "../api.js";
import { homePath, useAuth } from "../auth.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";

const FIELDS = [
  ["full_name", "Full name", "text"],
  ["email", "Email address", "email"],
  ["phone", "Phone number", "tel"],
  ["password", "Password", "password"],
  ["confirm_password", "Confirm password", "password"],
];

export default function Register() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", password: "", confirm_password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={homePath(user)} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await api("/register/", { method: "POST", body: form });
      navigate("/login", { state: { registered: true } });
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 480 }}>
      <div className="card-body p-4">
        <h1 className="h4 mb-3">Create an account</h1>
        <ErrorAlert message={error} />
        <form onSubmit={handleSubmit}>
          {FIELDS.map(([name, label, type]) => (
            <div className="mb-3" key={name}>
              <label className="form-label" htmlFor={name}>{label}</label>
              <input
                className="form-control"
                id={name}
                type={type}
                required
                minLength={name === "password" ? 8 : undefined}
                value={form[name]}
                onChange={(e) => setForm({ ...form, [name]: e.target.value })}
              />
            </div>
          ))}
          <button className="btn btn-primary w-100" disabled={busy}>{busy ? "Creating..." : "Register"}</button>
        </form>
        <p className="small mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}
