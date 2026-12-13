import { Link } from "react-router-dom";

import ComplaintTable from "../components/ComplaintTable.jsx";
import ErrorAlert from "../components/ErrorAlert.jsx";
import Loading from "../components/Loading.jsx";
import StatCards from "../components/StatCards.jsx";
import { useApi } from "../useApi.js";

export default function Dashboard() {
  const { data, error, loading } = useApi("/dashboard/");
  if (error) return <ErrorAlert message={error} />;
  if (loading || !data) return <Loading />;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">My Dashboard</h1>
        <Link className="btn btn-primary" to="/submit">New complaint</Link>
      </div>
      <StatCards
        items={[
          ["Total", data.total],
          ["Pending", data.pending],
          ["In Progress", data.in_progress],
          ["Resolved", data.resolved],
        ]}
      />
      <h2 className="h5">Recent complaints</h2>
      <ComplaintTable complaints={data.recent} />
    </>
  );
}
