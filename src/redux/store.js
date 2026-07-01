import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./features/blogs/blogSlice.js";
import categoryReducer from "./features/categories/categorySlice.js";

// configureStore already wires up redux-thunk by default via
// getDefaultMiddleware, so every createAsyncThunk above works out
// of the box — no extra middleware setup required.
const store = configureStore({
  reducer: {
    blogs: blogReducer,
    categories: categoryReducer,
  },
});

export default store;
