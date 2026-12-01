export function Loader({ label = 'Loading images…' }) {
  return (
    <div className="status" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ query, onReset }) {
  return (
    <div className="status">
      <p className="status__title">No photos found for “{query}”</p>
      <p className="status__text">Check the spelling or try a broader keyword like “nature” or “city”.</p>
      <button className="btn" type="button" onClick={onReset}>
        Show popular photos
      </button>
    </div>
  );
}

export function ErrorState({ title, detail, onRetry, showRetry = true }) {
  return (
    <div className="status status--error" role="alert">
      <p className="status__title">{title}</p>
      <p className="status__text">{detail}</p>
      {showRetry && (
        <button className="btn" type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
