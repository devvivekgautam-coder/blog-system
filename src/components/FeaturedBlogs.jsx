import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate.js";
import "./FeaturedBlogs.css";

function FeaturedBlogs({ blogs }) {
  if (!blogs.length) return null;

  return (
    <section className="section featured">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Editor's picks</span>
            <h2>Featured Blogs</h2>
          </div>
          <Link to="/blogs" className="btn btn-ghost btn-sm">
            View all
          </Link>
        </div>

        <div className="featured-grid">
          {blogs.map((blog, i) => (
            <Link to={`/blogs/${blog.id}`} key={blog.id} className={`featured-item ${i === 0 ? "featured-item--lead" : ""}`}>
              <div className="featured-media">
                <img src={blog.image} alt={blog.title} loading="lazy" />
              </div>
              <div className="featured-copy">
                <span className="featured-category">{blog.category}</span>
                <h3>{blog.title}</h3>
                <p className="featured-meta">
                  {blog.author} · {formatDate(blog.publishDate)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBlogs;
