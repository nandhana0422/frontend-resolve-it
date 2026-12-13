import { Link } from "react-router-dom";

import StatusBadge from "./StatusBadge.jsx";

export default function ComplaintTable({ complaints, showUser = false }) {
  if (!complaints.length) return <div className="alert alert-light border">No complaints found.</div>;

  return (
    <div className="table-responsive card shadow-sm">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            {showUser && <th>User</th>}
            <th>Category</th>
            <th>Submitted</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td className="text-nowrap">{c.complaint_id}</td>
              <td>{c.title}</td>
              {showUser && <td>{c.user_name}</td>}
              <td>{c.category_name}</td>
              <td className="text-nowrap">{new Date(c.created_at).toLocaleDateString("en-IN")}</td>
              <td><StatusBadge status={c.status} label={c.status_display} /></td>
              <td><Link className="btn btn-sm btn-outline-primary" to={`/complaints/${c.id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
