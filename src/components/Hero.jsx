import { Link } from "react-router-dom";
import { FiArrowRight, FiEdit3 } from "react-icons/fi";
import "./Hero.css";

function Hero({ blogCount, categoryCount, authorCount }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">A quieter place to write</span>
          <h1 className="hero-title">
            Stories worth <em>slowing down</em> for.
          </h1>
          <p className="hero-subtitle">
            Inkline is a small blog management system — write, organize and publish
            posts across categories, all backed by a real CRUD workflow.
          </p>
          <div className="hero-actions">
            <Link to="/blogs" className="btn btn-primary">
              Read the blogs <FiArrowRight />
            </Link>
            <Link to="/add-blog" className="btn btn-secondary">
              <FiEdit3 /> Start writing
            </Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-card">
            <span className="hero-stat-number">{blogCount}</span>
            <span className="hero-stat-label">Blog posts</span>
          </div>
          <div className="hero-stat-card hero-stat-card--offset">
            <span className="hero-stat-number">{categoryCount}</span>
            <span className="hero-stat-label">Categories</span>
          </div>
          <div className="hero-stat-card">
            <span className="hero-stat-number">{authorCount}</span>
            <span className="hero-stat-label">Authors</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
