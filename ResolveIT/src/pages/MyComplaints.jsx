import { useState } from "react";

import ComplaintTable from "../components/ComplaintTable.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Loading from "../components/Loading.jsx";
import Pagination from "../components/Pagination.jsx";
import { useApi } from "../useApi.js";

export default function MyComplaints() {
  const [page, setPage] = useState(1);
  const { data, error, loading } = useApi(`/complaints/?page=${page}`);

  return (
    <>
      <h1 className="h3 mb-3">My Complaints</h1>
      <ErrorAlert message={error} />
      {loading && <Loading />}
      {!loading && data && (
        <>
          <ComplaintTable complaints={data.results} />
          <Pagination page={page} count={data.count} onChange={setPage} />
        </>
      )}
    </>
  );
}
