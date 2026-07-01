import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { FiEdit3 } from "react-icons/fi";

import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import BlogCard from "../components/BlogCard.jsx";
import Pagination from "../components/Pagination.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal.jsx";
import { BlogCardSkeleton } from "../components/Loader.jsx";

import { fetchBlogs, deleteBlog } from "../redux/features/blogs/blogThunk.js";
import { fetchCategories } from "../redux/features/categories/categoryThunk.js";
import {
  setSearch,
  setCategoryFilter,
  setStatusFilter,
  setSort,
  setCurrentPage,
} from "../redux/features/blogs/blogSlice.js";

const PAGE_SIZE = 10;

function Blogs() {
  const dispatch = useDispatch();
  const { blogs, loading, error, search, filter, sort, currentPage } = useSelector(
    (state) => state.blogs
  );
  const { categories } = useSelector((state) => state.categories);

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchBlogs());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      );
    }

    if (filter.category !== "All") {
      result = result.filter((b) => b.category === filter.category);
    }

    if (filter.status !== "All") {
      result = result.filter((b) => b.status === filter.status);
    }

    switch (sort) {
      case "oldest":
        result.sort((a, b) => new Date(a.publishDate) - new Date(b.publishDate));
        break;
      case "az":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "za":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "latest":
      default:
        result.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
    }

    return result;
  }, [blogs, search, filter, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedBlogs = filteredBlogs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await dispatch(deleteBlog(pendingDelete.id)).unwrap();
      toast.success("Blog deleted successfully.");
    } catch (err) {
      toast.error(err || "Could not delete blog.");
    } finally {
      setDeleting(false);
      setPendingDelete(null);
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <span className="eyebrow">The archive</span>
          <h1 className="page-title">All Blogs</h1>
          <p className="page-subtitle">
            Search, filter and sort through every post published on Inkline.
          </p>
        </div>
      </div>

      <div className="section container">
        <div className="toolbar">
          <SearchBar value={search} onChange={(v) => dispatch(setSearch(v))} />
          <CategoryFilter
            categories={categories}
            filterCategory={filter.category}
            filterStatus={filter.status}
            sort={sort}
            onCategoryChange={(v) => dispatch(setCategoryFilter(v))}
            onStatusChange={(v) => dispatch(setStatusFilter(v))}
            onSortChange={(v) => dispatch(setSort(v))}
          />
        </div>

        {error && <p style={{ color: "#b3261e", marginBottom: 24 }}>{error}</p>}

        {loading && blogs.length === 0 ? (
          <BlogCardSkeleton count={9} />
        ) : filteredBlogs.length === 0 ? (
          <EmptyState
            icon={FiEdit3}
            title="No blogs match your search"
            message="Try adjusting your search term or filters, or write the first post yourself."
            actionLabel="Write a blog"
            actionTo="/add-blog"
          />
        ) : (
          <>
            <div className="blog-grid">
              {paginatedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} onDeleteRequest={setPendingDelete} />
              ))}
            </div>
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) => dispatch(setCurrentPage(page))}
            />
          </>
        )}
      </div>

      <ConfirmDeleteModal
        open={!!pendingDelete}
        title={pendingDelete?.title}
        onCancel={() => setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </>
  );
}

export default Blogs;
