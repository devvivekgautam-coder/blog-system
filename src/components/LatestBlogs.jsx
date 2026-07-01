import { Link } from "react-router-dom";
import BlogCard from "./BlogCard.jsx";

function LatestBlogs({ blogs, onDeleteRequest }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Fresh off the press</span>
            <h2>Latest Blogs</h2>
          </div>
          <Link to="/blogs" className="btn btn-ghost btn-sm">
            Browse all
          </Link>
        </div>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} onDeleteRequest={onDeleteRequest} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestBlogs;
