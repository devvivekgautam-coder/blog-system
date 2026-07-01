import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Hero from "../components/Hero.jsx";
import FeaturedBlogs from "../components/FeaturedBlogs.jsx";
import LatestBlogs from "../components/LatestBlogs.jsx";
import Loader, { BlogCardSkeleton } from "../components/Loader.jsx";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal.jsx";
import { fetchBlogs } from "../redux/features/blogs/blogThunk.js";
import { deleteBlog } from "../redux/features/blogs/blogThunk.js";
import { fetchCategories } from "../redux/features/categories/categoryThunk.js";

function Home() {
  const dispatch = useDispatch();
  const { blogs, loading, error } = useSelector((state) => state.blogs);
  const { categories } = useSelector((state) => state.categories);

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    dispatch(fetchBlogs());
    dispatch(fetchCategories());
  }, [dispatch]);

  const featured = useMemo(() => blogs.filter((b) => b.featured).slice(0, 4), [blogs]);
  const latest = useMemo(
    () =>
      [...blogs]
        .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
        .slice(0, 6),
    [blogs]
  );
  const authorCount = useMemo(() => new Set(blogs.map((b) => b.author)).size, [blogs]);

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
      <Hero blogCount={blogs.length} categoryCount={categories.length} authorCount={authorCount} />

      {loading && blogs.length === 0 && (
        <div className="section container">
          <BlogCardSkeleton count={3} />
        </div>
      )}

      {error && blogs.length === 0 && (
        <div className="section container">
          <p style={{ color: "#b3261e", textAlign: "center" }}>{error}</p>
        </div>
      )}

      {!loading && featured.length > 0 && <FeaturedBlogs blogs={featured} />}
      {!loading && latest.length > 0 && (
        <LatestBlogs blogs={latest} onDeleteRequest={setPendingDelete} />
      )}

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

export default Home;
