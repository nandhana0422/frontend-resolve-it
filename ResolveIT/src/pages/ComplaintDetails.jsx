import { useState } from "react";
import { useParams } from "react-router-dom";

import { api, downloadAttachment } from "../api.js";
import { useAuth } from "../auth.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Loading from "../components/Loading.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useApi } from "../useApi.js";

const formatDateTime = (value) => new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

// Admin-only form for changing the status and recording remarks.
function StatusForm({ complaint, onSaved }) {
  const [status, setStatus] = useState(complaint.status);
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const options = [{ value: complaint.status, label: `${complaint.status_display} (current)` }, ...complaint.allowed_statuses];

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api(`/complaints/${complaint.id}/status/`, { method: "PATCH", body: { status, remarks } });
      onSaved();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <form className="card shadow-sm mb-3" onSubmit={handleSubmit}>
      <div className="card-body">
        <h2 className="h5">Update status</h2>
        <ErrorAlert message={error} />
        <select className="form-select mb-2" aria-label="New status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <textarea
          className="form-control mb-2"
          rows={3}
          maxLength={2000}
          aria-label="Remarks"
          placeholder={status === "rejected" ? "Reason for rejection (required)" : "Resolution or progress remarks"}
          required={status === "rejected" || status === complaint.status}
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
        <button className="btn btn-primary" disabled={busy}>Save</button>
      </div>
    </form>
  );
}

// Owners may correct a complaint until an administrator starts reviewing it.
function EditForm({ complaint, onDone, onCancel }) {
  const [title, setTitle] = useState(complaint.title);
  const [description, setDescription] = useState(complaint.description);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await api(`/complaints/${complaint.id}/`, { method: "PATCH", body: { title, description } });
      onDone();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <ErrorAlert message={error} />
      <input className="form-control mb-2" aria-label="Title" required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea className="form-control mb-2" aria-label="Description" required rows={5} value={description} onChange={(e) => setDescription(e.target.value)} />
      <button className="btn btn-primary me-2">Save changes</button>
      <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default function ComplaintDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: complaint, error, reload } = useApi(`/complaints/${id}/`);
  const [editing, setEditing] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  if (error) return <ErrorAlert message={error} />;
  if (!complaint || String(complaint.id) !== id) return <Loading />;

  const isAdmin = user.role === "admin";
  const canEdit = !isAdmin && complaint.status === "submitted";

  return (
    <div className="row g-3">
      <div className="col-lg-7">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between">
              <span className="text-muted">{complaint.complaint_id}</span>
              <StatusBadge status={complaint.status} label={complaint.status_display} />
            </div>
            {editing && canEdit ? (
              <EditForm complaint={complaint} onCancel={() => setEditing(false)} onDone={() => { setEditing(false); reload(); }} />
            ) : (
              <>
                <h1 className="h4 mt-2">{complaint.title}</h1>
                <p className="pre-wrap">{complaint.description}</p>
              </>
            )}
            <hr />
            <dl className="row mb-0">
              <dt className="col-sm-4">Category</dt><dd className="col-sm-8">{complaint.category_name}</dd>
              <dt className="col-sm-4">Complaint date</dt><dd className="col-sm-8">{complaint.complaint_date}</dd>
              <dt className="col-sm-4">Submitted</dt><dd className="col-sm-8">{formatDateTime(complaint.created_at)}</dd>
              <dt className="col-sm-4">Last updated</dt><dd className="col-sm-8">{formatDateTime(complaint.updated_at)}</dd>
              {isAdmin && (
                <>
                  <dt className="col-sm-4">Submitted by</dt>
                  <dd className="col-sm-8">{complaint.user_name}<br />{complaint.user_email}<br />{complaint.user_phone}</dd>
                </>
              )}
              {complaint.admin_remarks && (
                <>
                  <dt className="col-sm-4">Admin remarks</dt>
                  <dd className="col-sm-8 pre-wrap">{complaint.admin_remarks}</dd>
                </>
              )}
            </dl>
            <ErrorAlert message={downloadError} />
            {complaint.attachment_name && (
              <button
                type="button"
                className="btn btn-outline-primary btn-sm mt-2 me-2"
                onClick={() => downloadAttachment(complaint.id, complaint.attachment_name).catch((e) => setDownloadError(e.message))}
              >
                Download {complaint.attachment_name}
              </button>
            )}
            {canEdit && !editing && (
              <button type="button" className="btn btn-outline-secondary btn-sm mt-2" onClick={() => setEditing(true)}>Edit</button>
            )}
          </div>
        </div>
      </div>
      <div className="col-lg-5">
        {isAdmin && <StatusForm key={complaint.updated_at} complaint={complaint} onSaved={reload} />}
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h5">History</h2>
            <ul className="list-group list-group-flush">
              {complaint.history.map((h) => (
                <li className="list-group-item px-0" key={h.id}>
                  <StatusBadge status={h.new_status} label={h.new_status_display} />
                  <div className="small text-muted">
                    {formatDateTime(h.updated_at)}{h.updated_by_name && ` by ${h.updated_by_name}`}
                  </div>
                  {h.remarks && <div className="pre-wrap">{h.remarks}</div>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
