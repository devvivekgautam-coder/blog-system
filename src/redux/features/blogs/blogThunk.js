import { createAsyncThunk } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import axiosInstance from "../../../services/axiosInstance.js";

// Every API call in the app happens inside a thunk — components only
// ever dispatch these, they never touch axios directly.

export const fetchBlogs = createAsyncThunk(
  "blogs/fetchBlogs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/blogs");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBlogById = createAsyncThunk(
  "blogs/fetchBlogById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createBlog = createAsyncThunk(
  "blogs/createBlog",
  async (blogData, { rejectWithValue }) => {
    try {
      const payload = {
        ...blogData,
        id: uuidv4(),
        likes: 0,
        bookmarked: false,
      };
      const response = await axiosInstance.post("/blogs", payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateBlog = createAsyncThunk(
  "blogs/updateBlog",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/blogs/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteBlog = createAsyncThunk(
  "blogs/deleteBlog",
  async (id, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`/blogs/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const toggleLikeBlog = createAsyncThunk(
  "blogs/toggleLikeBlog",
  async (blog, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/blogs/${blog.id}`, {
        ...blog,
        likes: blog.liked ? blog.likes - 1 : blog.likes + 1,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const toggleBookmarkBlog = createAsyncThunk(
  "blogs/toggleBookmarkBlog",
  async (blog, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/blogs/${blog.id}`, {
        ...blog,
        bookmarked: !blog.bookmarked,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
