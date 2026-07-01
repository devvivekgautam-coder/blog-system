import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { generateSlug } from "../utils/generateSlug.js";
import { validateBlogForm } from "../utils/validation.js";
import "./BlogForm.css";

const emptyForm = {
  title: "",
  slug: "",
  author: "",
  category: "",
  description: "",
  content: "",
  image: "",
  publishDate: new Date().toISOString().slice(0, 10),
  tags: "",
  status: "Draft",
  featured: false,
};

// Shared by AddBlog and EditBlog so the two pages don't duplicate
// the same fields, validation and layout.
function BlogForm({ initialValues, onSubmit, submitLabel, submitting }) {
  const { categories } = useSelector((state) => state.categories);
  const [values, setValues] = useState(initialValues || emptyForm);
  const [errors, setErrors] = useState({});
  const [slugTouched, setSlugTouched] = useState(!!initialValues?.slug);

  useEffect(() => {
    if (initialValues) {
      setValues({ ...emptyForm, ...initialValues });
      setSlugTouched(true);
    }
  }, [initialValues]);

  const handleChange = (field, value) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "title" && !slugTouched) {
        next.slug = generateSlug(value);
      }
      return next;
    });
  };

  const handleSlugChange = (value) => {
    setSlugTouched(true);
    handleChange("slug", generateSlug(value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBlogForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      ...values,
      slug: values.slug || generateSlug(values.title),
      tags: values.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    onSubmit(payload);
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit} noValidate>
      <div className="blog-form-grid">
        <div className={`field ${errors.title ? "has-error" : ""}`}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={values.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="Give your post a title"
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="field">
          <label htmlFor="slug">Slug (auto-generated)</label>
          <input
            id="slug"
            type="text"
            value={values.slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            placeholder="my-post-title"
          />
        </div>

        <div className={`field ${errors.author ? "has-error" : ""}`}>
          <label htmlFor="author">Author</label>
          <input
            id="author"
            type="text"
            value={values.author}
            onChange={(e) => handleChange("author", e.target.value)}
            placeholder="Author name"
          />
          {errors.author && <span className="field-error">{errors.author}</span>}
        </div>

        <div className={`field ${errors.category ? "has-error" : ""}`}>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className={`field ${errors.image ? "has-error" : ""}`}>
          <label htmlFor="image">Image URL</label>
          <input
            id="image"
            type="text"
            value={values.image}
            onChange={(e) => handleChange("image", e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
          {errors.image && <span className="field-error">{errors.image}</span>}
        </div>

        <div className={`field ${errors.publishDate ? "has-error" : ""}`}>
          <label htmlFor="publishDate">Publish Date</label>
          <input
            id="publishDate"
            type="date"
            value={values.publishDate}
            onChange={(e) => handleChange("publishDate", e.target.value)}
          />
          {errors.publishDate && <span className="field-error">{errors.publishDate}</span>}
        </div>

        <div className="field">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            id="tags"
            type="text"
            value={Array.isArray(values.tags) ? values.tags.join(", ") : values.tags}
            onChange={(e) => handleChange("tags", e.target.value)}
            placeholder="react, javascript, webdev"
          />
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={values.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>
      </div>

      <div className={`field ${errors.description ? "has-error" : ""}`}>
        <label htmlFor="description">Short Description</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="A one or two sentence summary shown on blog cards"
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className={`field ${errors.content ? "has-error" : ""}`}>
        <label htmlFor="content">Full Content</label>
        <textarea
          id="content"
          style={{ minHeight: 220 }}
          value={values.content}
          onChange={(e) => handleChange("content", e.target.value)}
          placeholder="Write the full blog post here..."
        />
        {errors.content && <span className="field-error">{errors.content}</span>}
      </div>

      <div className="checkbox-field">
        <input
          id="featured"
          type="checkbox"
          checked={values.featured}
          onChange={(e) => handleChange("featured", e.target.checked)}
        />
        <label htmlFor="featured">Feature this post on the homepage</label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default BlogForm;
