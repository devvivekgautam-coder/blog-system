import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BlogForm from "../components/BlogForm.jsx";
import { Loader } from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { fetchBlogById, updateBlog } from "../redux/features/blogs/blogThunk.js";
import { fetchCategories } from "../redux/features/categories/categoryThunk.js";
import { clearSelectedBlog } from "../redux/features/blogs/blogSlice.js";

function EditBlog() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedBlog: blog, loading } = useSelector((state) => state.blogs);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchBlogById(id));
    dispatch(fetchCategories());
    return () => dispatch(clearSelectedBlog());
  }, [dispatch, id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await dispatch(updateBlog({ id, data: { ...blog, ...payload } })).unwrap();
      toast.success("Blog updated successfully.");
      navigate(`/blogs/${id}`);
    } catch (err) {
      toast.error(err || "Could not update blog.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !blog) {
    return <Loader label="Loading blog..." />;
  }

  if (!loading && !blog) {
    return (
      <div className="section container">
        <EmptyState
          title="Blog not found"
          message="We couldn't find that post to edit."
          actionLabel="Back to blogs"
          actionTo="/blogs"
        />
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Editing</span>
          <h1 className="page-title">Edit Blog</h1>
          <p className="page-subtitle">Update the fields below and save your changes.</p>
        </div>
      </div>

      <div className="section container">
        {blog && (
          <BlogForm
            initialValues={blog}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            submitting={submitting}
          />
        )}
      </div>
    </>
  );
}

export default EditBlog;
