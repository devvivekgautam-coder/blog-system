import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Blogs from "../pages/Blogs.jsx";
import BlogDetails from "../pages/BlogDetails.jsx";
import AddBlog from "../pages/AddBlog.jsx";
import EditBlog from "../pages/EditBlog.jsx";
import Categories from "../pages/Categories.jsx";
import NotFound from "../pages/NotFound.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blogs/:id" element={<BlogDetails />} />
      <Route path="/add-blog" element={<AddBlog />} />
      <Route path="/edit-blog/:id" element={<EditBlog />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
