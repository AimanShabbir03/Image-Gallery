export default function DownloadButton({ busy, onClick, label = 'Download', className = '' }) {
  return (
    <button
      type="button"
      className={`download-btn ${className}`}
      onClick={onClick}
      disabled={busy}
      aria-label={busy ? 'Downloading image' : 'Download image'}
    >
      {busy ? (
        <span className="spinner spinner--small" aria-hidden="true" />
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {label && <span>{busy ? 'Saving…' : label}</span>}
    </button>
  );
}
