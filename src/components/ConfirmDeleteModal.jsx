import { FiAlertTriangle } from "react-icons/fi";
import "./ConfirmDeleteModal.css";

function ConfirmDeleteModal({ open, title, onConfirm, onCancel, loading }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">
          <FiAlertTriangle />
        </div>
        <h3>Delete this item?</h3>
        <p>
          Are you sure you want to delete <strong>{title}</strong>? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            No, keep it
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? "Deleting..." : "Yes, delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDeleteModal;
