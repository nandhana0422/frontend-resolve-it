export default function ErrorAlert({ message }) {
  if (!message) return null;
  return <div className="alert alert-danger pre-wrap" role="alert">{message}</div>;
}
