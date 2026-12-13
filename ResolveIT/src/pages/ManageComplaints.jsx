import { useState } from "react";

import ComplaintTable from "../components/ComplaintTable.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Loading from "../components/Loading.jsx";
import Pagination from "../components/Pagination.jsx";
import { useApi } from "../useApi.js";

const STATUSES = [
  ["pending", "All pending"],
  ["submitted", "Submitted"],
  ["under_review", "Under Review"],
  ["in_progress", "In Progress"],
  ["resolved", "Resolved"],
  ["rejected", "Rejected"],
];

export default function ManageComplaints() {
  const [text, setText] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", category: "", page: 1 });
  const categories = useApi("/categories/");
  const { data, error, loading } = useApi(`/complaints/?${new URLSearchParams(filters)}`);

  // Changing any filter goes back to page 1.
  const change = (changes) => setFilters({ ...filters, page: 1, ...changes });

  function handleSearch(event) {
    event.preventDefault();
    change({ search: text });
  }

  return (
    <>
      <h1 className="h3 mb-3">Manage Complaints</h1>
      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        <div className="col-md-5">
          <input className="form-control" placeholder="Search by ID, title, description or user" aria-label="Search" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" aria-label="Filter by category" value={filters.category} onChange={(e) => change({ category: e.target.value })}>
            <option value="">All categories</option>
            {categories.data?.map((c) => <option key={c.id} value={c.id}>{c.category_name}</option>)}
          </select>
        </div>
        <div className="col-6 col-md-3">
          <select className="form-select" aria-label="Filter by status" value={filters.status} onChange={(e) => change({ status: e.target.value })}>
            <option value="">All statuses</option>
            {STATUSES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="col-md-1 d-grid">
          <button className="btn btn-primary">Search</button>
        </div>
      </form>
      <ErrorAlert message={error} />
      {loading && <Loading />}
      {!loading && data && (
        <>
          <ComplaintTable complaints={data.results} showUser />
          <Pagination page={filters.page} count={data.count} onChange={(page) => setFilters({ ...filters, page })} />
        </>
      )}
    </>
  );
}
