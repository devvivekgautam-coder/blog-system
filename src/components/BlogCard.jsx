import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiHeart, FiBookmark, FiEdit2, FiTrash2, FiArrowUpRight } from "react-icons/fi";
import { formatDate } from "../utils/formatDate.js";
import { toggleLikeBlog, toggleBookmarkBlog } from "../redux/features/blogs/blogThunk.js";
import "./BlogCard.css";

function BlogCard({ blog, onDeleteRequest }) {
  const dispatch = useDispatch();

  const handleLike = (e) => {
    e.preventDefault();
    dispatch(toggleLikeBlog(blog));
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    dispatch(toggleBookmarkBlog(blog));
  };

  return (
    <article className="blog-card">
      <Link to={`/blogs/${blog.id}`} className="blog-card-media">
        <img src={blog.image} alt={blog.title} loading="lazy" />
        <span className={`status-badge ${blog.status.toLowerCase()} blog-card-status`}>
          {blog.status}
        </span>
      </Link>

      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span className="blog-card-category">{blog.category}</span>
          <span>·</span>
          <span>{formatDate(blog.publishDate)}</span>
        </div>

        <Link to={`/blogs/${blog.id}`}>
          <h3 className="blog-card-title">{blog.title}</h3>
        </Link>

        <p className="blog-card-desc">{blog.description}</p>

        <div className="blog-card-footer">
          <span className="blog-card-author">By {blog.author}</span>
          <div className="blog-card-actions">
            <button
              className={`btn btn-icon btn-sm-icon ${blog.likes > 0 ? "active" : ""}`}
              onClick={handleLike}
              title="Like"
              aria-label="Like this blog"
            >
              <FiHeart /> 
            </button>
            <button
              className={`btn btn-icon btn-sm-icon ${blog.bookmarked ? "active" : ""}`}
              onClick={handleBookmark}
              title="Bookmark"
              aria-label="Bookmark this blog"
            >
              <FiBookmark />
            </button>
            <Link
              to={`/edit-blog/${blog.id}`}
              className="btn btn-icon btn-sm-icon"
              title="Edit"
              aria-label="Edit this blog"
            >
              <FiEdit2 />
            </Link>
            <button
              className="btn btn-icon btn-sm-icon"
              onClick={() => onDeleteRequest(blog)}
              title="Delete"
              aria-label="Delete this blog"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>

        <Link to={`/blogs/${blog.id}`} className="blog-card-readmore">
          Read more <FiArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;
