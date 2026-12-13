import { Link } from "react-router-dom";

import { homePath, useAuth } from "../auth.jsx";

const FEATURES = [
  ["Submit", "Report a problem online and get a unique complaint ID."],
  ["Track", "Follow every status change from submission to resolution."],
  ["Resolve", "Administrators review, update and record remarks in one place."],
];

export default function Home() {
  const { user } = useAuth();
  return (
    <>
      <div className="text-center py-5">
        <h1 className="display-5 fw-bold">Complaints, handled clearly</h1>
        <p className="lead text-muted">Submit, track and resolve complaints on one platform.</p>
        {user ? (
          <Link className="btn btn-primary btn-lg" to={homePath(user)}>Go to dashboard</Link>
        ) : (
          <>
            <Link className="btn btn-primary btn-lg me-2" to="/register">Get started</Link>
            <Link className="btn btn-outline-primary btn-lg" to="/login">Login</Link>
          </>
        )}
      </div>
      <div className="row g-3">
        {FEATURES.map(([title, text]) => (
          <div className="col-md-4" key={title}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h2 className="h5">{title}</h2>
                <p className="mb-0 text-muted">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
