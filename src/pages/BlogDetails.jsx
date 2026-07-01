import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  FiHeart,
  FiBookmark,
  FiEdit2,
  FiTrash2,
  FiArrowLeft,
  FiMessageCircle,
} from "react-icons/fi";

import { Loader } from "../components/Loader.jsx";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { formatDate } from "../utils/formatDate.js";
import {
  fetchBlogById,
  deleteBlog,
  toggleLikeBlog,
  toggleBookmarkBlog,
} from "../redux/features/blogs/blogThunk.js";
import { fetchBlogs } from "../redux/features/blogs/blogThunk.js";
import { clearSelectedBlog } from "../redux/features/blogs/blogSlice.js";
import "./BlogDetails.css";

function BlogDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedBlog: blog, blogs, loading, error } = useSelector((state) => state.blogs);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    dispatch(fetchBlogById(id));
    if (blogs.length === 0) dispatch(fetchBlogs());
    window.scrollTo(0, 0);
    return () => dispatch(clearSelectedBlog());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const relatedPosts = blogs
    .filter((b) => b.id !== id && b.category === blog?.category)
    .slice(0, 3);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await dispatch(deleteBlog(id)).unwrap();
      toast.success("Blog deleted successfully.");
      navigate("/blogs");
    } catch (err) {
      toast.error(err || "Could not delete blog.");
      setDeleting(false);
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments((prev) => [
      ...prev,
      { id: Date.now(), author: "Guest Reader", text: commentText.trim() },
    ]);
    setCommentText("");
    toast.success("Comment added.");
  };

  if (loading && !blog) {
    return <Loader label="Loading blog..." />;
  }

  if (!loading && (!blog || error)) {
    return (
      <div className="section container">
        <EmptyState
          title="Blog not found"
          message="This post may have been removed or the link is incorrect."
          actionLabel="Back to blogs"
          actionTo="/blogs"
        />
      </div>
    );
  }

  if (!blog) return null;

  return (
    <article className="blog-details">
      <div className="blog-details-hero">
        <img src={blog.image} alt={blog.title} />
        <div className="blog-details-overlay" />
        <div className="container blog-details-hero-content">
          <Link to="/blogs" className="blog-details-back">
            <FiArrowLeft /> Back to blogs
          </Link>
          <span className="eyebrow" style={{ color: "#ffb89d" }}>
            {blog.category}
          </span>
          <h1>{blog.title}</h1>
          <p className="blog-details-meta">
            By {blog.author} · {formatDate(blog.publishDate)} ·{" "}
            <span className={`status-badge ${blog.status.toLowerCase()}`}>{blog.status}</span>
          </p>
        </div>
      </div>

      <div className="container blog-details-body">
        <div className="blog-details-actions">
          <button
            className={`btn btn-ghost btn-sm ${blog.likes > 0 ? "active" : ""}`}
            onClick={() => dispatch(toggleLikeBlog(blog))}
          >
            <FiHeart /> {blog.likes} Likes
          </button>
          <button
            className={`btn btn-ghost btn-sm ${blog.bookmarked ? "active" : ""}`}
            onClick={() => dispatch(toggleBookmarkBlog(blog))}
          >
            <FiBookmark /> {blog.bookmarked ? "Bookmarked" : "Bookmark"}
          </button>
          <Link to={`/edit-blog/${blog.id}`} className="btn btn-secondary btn-sm">
            <FiEdit2 /> Edit
          </Link>
          <button className="btn btn-danger btn-sm" onClick={() => setConfirmOpen(true)}>
            <FiTrash2 /> Delete
          </button>
        </div>

        <div className="blog-details-content">
          {blog.content.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="blog-details-tags">
          {(blog.tags || []).map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>

        {relatedPosts.length > 0 && (
          <div className="related-posts">
            <h3>Related Posts</h3>
            <div className="related-posts-grid">
              {relatedPosts.map((post) => (
                <Link to={`/blogs/${post.id}`} key={post.id} className="related-post-card">
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <div>
                    <h4>{post.title}</h4>
                    <span>{formatDate(post.publishDate)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="comments-section">
          <h3>
            <FiMessageCircle /> Comments ({comments.length})
          </h3>

          <form className="comment-form" onSubmit={handleAddComment}>
            <textarea
              placeholder="Share your thoughts..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Post Comment
            </button>
          </form>

          <div className="comment-list">
            {comments.length === 0 ? (
              <p className="comment-empty">Be the first to share your thoughts.</p>
            ) : (
              comments.map((c) => (
                <div className="comment-item" key={c.id}>
                  <div className="comment-avatar">{c.author.charAt(0)}</div>
                  <div>
                    <strong>{c.author}</strong>
                    <p>{c.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <ConfirmDeleteModal
        open={confirmOpen}
        title={blog.title}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </article>
  );
}

export default BlogDetails;
