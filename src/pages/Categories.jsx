import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { FiPlus, FiEdit2, FiTrash2, FiTag } from "react-icons/fi";

import { Loader } from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal.jsx";
import { validateCategoryForm } from "../utils/validation.js";
import {
  fetchCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../redux/features/categories/categoryThunk.js";
import "./Categories.css";

const emptyForm = { name: "", description: "" };

function Categories() {
  const dispatch = useDispatch();
  const { categories, loading, error } = useSelector((state) => state.categories);
  const { blogs } = useSelector((state) => state.blogs);

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateCategoryForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      if (editingId) {
        await dispatch(updateCategory({ id: editingId, data: form })).unwrap();
        toast.success("Category updated.");
      } else {
        await dispatch(createCategory(form)).unwrap();
        toast.success("Category created.");
      }
      resetForm();
    } catch (err) {
      toast.error(err || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await dispatch(deleteCategory(pendingDelete.id)).unwrap();
      toast.success("Category deleted.");
    } catch (err) {
      toast.error(err || "Could not delete category.");
    } finally {
      setDeleting(false);
      setPendingDelete(null);
    }
  };

  const countForCategory = (name) => blogs.filter((b) => b.category === name).length;

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">Organize</span>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Create, edit and remove the categories your blogs belong to.</p>
        </div>
      </div>

      <div className="section container categories-layout">
        <form className="category-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit Category" : "New Category"}</h3>

          <div className={`field ${errors.name ? "has-error" : ""}`}>
            <label htmlFor="cat-name">Category Name</label>
            <input
              id="cat-name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="e.g. React"
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className={`field ${errors.description ? "has-error" : ""}`}>
            <label htmlFor="cat-desc">Description</label>
            <textarea
              id="cat-desc"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="What kind of posts live in this category?"
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="category-form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              <FiPlus /> {editingId ? "Save Changes" : "Add Category"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="category-list">
          {loading && categories.length === 0 ? (
            <Loader label="Loading categories..." />
          ) : error && categories.length === 0 ? (
            <p style={{ color: "#b3261e" }}>{error}</p>
          ) : categories.length === 0 ? (
            <EmptyState
              icon={FiTag}
              title="No categories yet"
              message="Create your first category using the form."
            />
          ) : (
            categories.map((cat) => (
              <div className="category-item" key={cat.id}>
                <div className="category-item-icon">
                  <FiTag />
                </div>
                <div className="category-item-body">
                  <h4>{cat.name}</h4>
                  <p>{cat.description}</p>
                  <span className="category-item-count">{countForCategory(cat.name)} posts</span>
                </div>
                <div className="category-item-actions">
                  <button className="btn btn-icon btn-sm-icon" onClick={() => handleEdit(cat)} aria-label="Edit category">
                    <FiEdit2 />
                  </button>
                  <button
                    className="btn btn-icon btn-sm-icon"
                    onClick={() => setPendingDelete(cat)}
                    aria-label="Delete category"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ConfirmDeleteModal
        open={!!pendingDelete}
        title={pendingDelete?.name}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </>
  );
}

export default Categories;
