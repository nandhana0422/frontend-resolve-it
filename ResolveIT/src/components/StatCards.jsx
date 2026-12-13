export default function StatCards({ items }) {
  return (
    <div className="row g-3 mb-4">
      {items.map(([label, value]) => (
        <div className="col-6 col-md" key={label}>
          <div className="card stat-card shadow-sm h-100">
            <div className="card-body">
              <div className="text-muted small">{label}</div>
              <div className="fs-2 fw-bold">{value}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
