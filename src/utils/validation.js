// Lightweight, dependency-free validation used by AddBlog / EditBlog.
// Returns an object of { fieldName: errorMessage } — an empty object
// means the form is valid.

const isValidImageUrl = (url) => {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol);
  } catch {
    return false;
  }
};

export function validateBlogForm(values) {
  const errors = {};

  if (!values.title?.trim()) {
    errors.title = "Title is required.";
  } else if (values.title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters.";
  }

  if (!values.author?.trim()) {
    errors.author = "Author is required.";
  }

  if (!values.category?.trim()) {
    errors.category = "Please select a category.";
  }

  if (!values.description?.trim()) {
    errors.description = "Short description is required.";
  } else if (values.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters.";
  }

  if (!values.content?.trim()) {
    errors.content = "Full content is required.";
  } else if (values.content.trim().length < 50) {
    errors.content = "Content must be at least 50 characters.";
  }

  if (!values.publishDate?.trim()) {
    errors.publishDate = "Publish date is required.";
  }

  if (!values.image?.trim()) {
    errors.image = "Image URL is required.";
  } else if (!isValidImageUrl(values.image.trim())) {
    errors.image = "Please enter a valid image URL.";
  }

  return errors;
}

export function validateCategoryForm(values) {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = "Category name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Category name is too short.";
  }

  if (!values.description?.trim()) {
    errors.description = "Description is required.";
  }

  return errors;
}
