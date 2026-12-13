import { useState } from "react";

import { api } from "../api.js";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Loading from "../components/Loading.jsx";
import Pagination from "../components/Pagination.jsx";
import { useApi } from "../useApi.js";

export default function ManageUsers() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState({ search: "", page: 1 });
  const [actionError, setActionError] = useState("");
  const { data, error, loading, reload } = useApi(`/users/?${new URLSearchParams(query)}`);

  async function toggle(user) {
    const verb = user.is_active ? "Deactivate" : "Activate";
    if (!window.confirm(`${verb} ${user.full_name}?`)) return;
    setActionError("");
    try {
      await api(`/users/${user.id}/`, { method: "PATCH", body: { is_active: !user.is_active } });
      reload();
    } catch (e) {
      setActionError(e.message);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    setQuery({ search: text, page: 1 });
  }

  return (
    <>
      <h1 className="h3 mb-3">Registered Users</h1>
      <form className="input-group mb-3" onSubmit={handleSearch}>
        <input className="form-control" placeholder="Search by name, email or phone" aria-label="Search users" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary">Search</button>
      </form>
      <ErrorAlert message={error || actionError} />
      {loading && <Loading />}
      {!loading && data && (
        <>
          <div className="table-responsive card shadow-sm">
            <table className="table align-middle mb-0">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Account</th><th /></tr>
              </thead>
              <tbody>
                {data.results.map((u) => (
                  <tr key={u.id}>
                    <td>{u.full_name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>
                      <span className={`badge text-bg-${u.is_active ? "success" : "secondary"}`}>
                        {u.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <button type="button" className={`btn btn-sm btn-outline-${u.is_active ? "danger" : "success"}`} onClick={() => toggle(u)}>
                        {u.is_active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={query.page} count={data.count} onChange={(page) => setQuery({ ...query, page })} />
        </>
      )}
    </>
  );
}
