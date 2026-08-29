export function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="d-flex justify-content-center align-items-center py-5">
      <div>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted text-center">{message}</p>
      </div>
    </div>
  );
}

export function Alert({ type = 'danger', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      {onClose && (
        <button type="button" className="btn-close" onClick={onClose} aria-label="Close" />
      )}
    </div>
  );
}

export function EmptyState({ icon = '📭', title, message, action = null }) {
  return (
    <div className="text-center py-5">
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
      <h5 className="text-muted">{title}</h5>
      <p className="text-muted small mb-3">{message}</p>
      {action && (
        <button className="btn btn-primary btn-sm" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}

export function SuccessMessage({ message, onClose }) {
  return <Alert type="success" message={message} onClose={onClose} />;
}

export function ErrorMessage({ message, onClose }) {
  return <Alert type="danger" message={message} onClose={onClose} />;
}

export function Modal({ isOpen, title, children, onClose, size = 'md' }) {
  if (!isOpen) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className={`modal-dialog modal-${size}`}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
}
