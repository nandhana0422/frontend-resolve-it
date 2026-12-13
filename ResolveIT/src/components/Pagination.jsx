export default function Pagination({ page, count, onChange }) {
  const pages = Math.ceil(count / 10); // matches PAGE_SIZE in Django settings
  if (pages <= 1) return null;
  return (
    <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
      <button type="button" className="btn btn-outline-primary btn-sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span className="small">Page {page} of {pages}</span>
      <button type="button" className="btn btn-outline-primary btn-sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
