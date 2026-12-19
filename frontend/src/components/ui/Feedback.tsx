export function FullPageLoader({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="centered-page" role="status" aria-live="polite">
      <div className="loader-card">
        <span className="spinner" aria-hidden="true" />
        <p className="hint">{message}</p>
      </div>
    </div>
  );
}
