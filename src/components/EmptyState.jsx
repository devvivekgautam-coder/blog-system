import { Link } from "react-router-dom";
import { FiInbox } from "react-icons/fi";
import "./EmptyState.css";

function EmptyState({
  icon: Icon = FiInbox,
  title = "Nothing here yet",
  message = "There's nothing to show right now.",
  actionLabel,
  actionTo,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
