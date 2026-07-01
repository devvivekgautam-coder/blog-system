import "./CategoryFilter.css";

// A reusable pill-style dropdown group used for category, status
// and sort filters on the Blogs listing page.
function CategoryFilter({ categories, filterCategory, filterStatus, sort, onCategoryChange, onStatusChange, onSortChange }) {
  return (
    <div className="filter-group">
      <select
        className="filter-select"
        value={filterCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="All">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.name}>
            {cat.name}
          </option>
        ))}
      </select>

      <select
        className="filter-select"
        value={filterStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="All">All Statuses</option>
        <option value="Published">Published</option>
        <option value="Draft">Draft</option>
      </select>

      <select
        className="filter-select"
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort blogs"
      >
        <option value="latest">Latest First</option>
        <option value="oldest">Oldest First</option>
        <option value="az">Title A-Z</option>
        <option value="za">Title Z-A</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
