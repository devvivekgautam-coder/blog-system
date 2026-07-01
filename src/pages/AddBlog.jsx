import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import BlogForm from "../components/BlogForm.jsx";
import { createBlog } from "../redux/features/blogs/blogThunk.js";
import { fetchCategories } from "../redux/features/categories/categoryThunk.js";

function AddBlog() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      const result = await dispatch(createBlog(payload)).unwrap();
      toast.success("Blog published successfully.");
      navigate(`/blogs/${result.id}`);
    } catch (err) {
      toast.error(err || "Could not create blog.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">New post</span>
          <h1 className="page-title">Write a Blog</h1>
          <p className="page-subtitle">
            Fill in the details below. Fields marked with validation are required.
          </p>
        </div>
      </div>

      <div className="section container">
        <BlogForm onSubmit={handleSubmit} submitLabel="Publish Blog" submitting={submitting} />
      </div>
    </>
  );
}

export default AddBlog;
