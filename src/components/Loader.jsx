import "./Loader.css";

// A small spinner for inline / button loading states.
export function Loader({ label = "Loading..." }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-spinner" />
      <span className="loader-label">{label}</span>
    </div>
  );
}

// Skeleton placeholder shown while the blog grid is fetching,
// so the layout doesn't jump once real content arrives.
export function BlogCardSkeleton({ count = 6 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-media shimmer" />
          <div className="skeleton-body">
            <div className="skeleton-line shimmer" style={{ width: "40%" }} />
            <div className="skeleton-line shimmer" style={{ width: "80%", height: 20 }} />
            <div className="skeleton-line shimmer" style={{ width: "95%" }} />
            <div className="skeleton-line shimmer" style={{ width: "60%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loader;
