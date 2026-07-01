// Converts a blog title into a URL-friendly slug.
// "Mastering Redux Toolkit!" -> "mastering-redux-toolkit"
export function generateSlug(title = "") {
  return title
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
