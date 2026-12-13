import { useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../api.js";
import ErrorAlert from "../components/ErrorAlert.jsx";
import { useApi } from "../useApi.js";

// Today's date in the visitor's own time zone, as YYYY-MM-DD.
const today = () => new Date().toLocaleDateString("en-CA");
const emptyForm = () => ({ title: "", category: "", description: "", complaint_date: today() });

export default function SubmitComplaint() {
  const categories = useApi("/categories/");
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);
  const [busy, setBusy] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (file) body.append("attachment", file);
    try {
      setCreated(await api("/complaints/", { method: "POST", body }));
      setForm(emptyForm());
      setFile(null);
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  }

  if (created) {
    return (
      <div className="alert alert-success">
        <h1 className="h4">Complaint submitted</h1>
        <p>Your complaint ID is <strong>{created.complaint_id}</strong>.</p>
        <Link className="btn btn-success me-2" to={`/complaints/${created.id}`}>View complaint</Link>
        <button type="button" className="btn btn-outline-success" onClick={() => setCreated(null)}>Submit another</button>
      </div>
    );
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 700 }}>
      <div className="card-body p-4">
        <h1 className="h4 mb-3">Submit a complaint</h1>
        <ErrorAlert message={error || categories.error} />
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="title">Title</label>
            <input className="form-control" id="title" name="title" maxLength={200} required value={form.title} onChange={update} />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="category">Category</label>
              <select className="form-select" id="category" name="category" required value={form.category} onChange={update}>
                <option value="">Select a category</option>
                {categories.data?.map((c) => <option key={c.id} value={c.id}>{c.category_name}</option>)}
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label" htmlFor="complaint_date">Complaint date</label>
              <input className="form-control" id="complaint_date" name="complaint_date" type="date" max={today()} required value={form.complaint_date} onChange={update} />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea className="form-control" id="description" name="description" rows={5} required value={form.description} onChange={update} />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="attachment">Attachment (optional, up to 5 MB)</label>
            <input className="form-control" id="attachment" type="file" accept=".pdf,.png,.jpg,.jpeg,.docx,.txt" onChange={(e) => setFile(e.target.files[0] ?? null)} />
          </div>
          <button className="btn btn-primary" disabled={busy}>{busy ? "Submitting..." : "Submit complaint"}</button>
        </form>
      </div>
    </div>
  );
}
