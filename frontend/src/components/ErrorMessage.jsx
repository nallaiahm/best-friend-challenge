import '../styles/ErrorMessage.css';

function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <span className="error-icon" role="img" aria-label="warning">
        ⚠️
      </span>
      <span className="error-text">{message}</span>
      {onRetry && (
        <button type="button" className="error-retry-btn" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
