import { Link } from "react-router-dom";
import { FiCompass } from "react-icons/fi";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found">
      <span className="not-found-code">404</span>
      <div className="not-found-icon">
        <FiCompass />
      </div>
      <h1>Lost the plot?</h1>
      <p>The page you're looking for doesn't exist or may have been moved.</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;
