import { createSlice } from "@reduxjs/toolkit";
import {
  fetchBlogs,
  fetchBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLikeBlog,
  toggleBookmarkBlog,
} from "./blogThunk.js";

const initialState = {
  blogs: [],
  selectedBlog: null,
  loading: false,
  error: null,
  search: "",
  filter: {
    category: "All",
    status: "All",
  },
  sort: "latest", // latest | oldest | az | za
  currentPage: 1,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.currentPage = 1;
    },
    setCategoryFilter(state, action) {
      state.filter.category = action.payload;
      state.currentPage = 1;
    },
    setStatusFilter(state, action) {
      state.filter.status = action.payload;
      state.currentPage = 1;
    },
    setSort(state, action) {
      state.sort = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    clearSelectedBlog(state) {
      state.selectedBlog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchBlogs
      .addCase(fetchBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to load blogs.";
      })
      // fetchBlogById
      .addCase(fetchBlogById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedBlog = null;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBlog = action.payload;
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Blog not found.";
      })
      // createBlog
      .addCase(createBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs.unshift(action.payload);
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create blog.";
      })
      // updateBlog
      .addCase(updateBlog.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.blogs[index] = action.payload;
        state.selectedBlog = action.payload;
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.error = action.payload || "Failed to update blog.";
      })
      // deleteBlog
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((b) => b.id !== action.payload);
      })
      .addCase(deleteBlog.rejected, (state, action) => {
        state.error = action.payload || "Failed to delete blog.";
      })
      // like / bookmark (share the same update-in-place logic)
      .addCase(toggleLikeBlog.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.blogs[index] = action.payload;
        if (state.selectedBlog?.id === action.payload.id) {
          state.selectedBlog = action.payload;
        }
      })
      .addCase(toggleBookmarkBlog.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.blogs[index] = action.payload;
        if (state.selectedBlog?.id === action.payload.id) {
          state.selectedBlog = action.payload;
        }
      });
  },
});

export const {
  setSearch,
  setCategoryFilter,
  setStatusFilter,
  setSort,
  setCurrentPage,
  clearSelectedBlog,
} = blogSlice.actions;

export default blogSlice.reducer;
