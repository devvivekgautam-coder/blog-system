# Inkline — Blog Management System

A complete, production-quality Blog Management System built with **React 19**, **Vite**,
**Redux Toolkit**, **Redux Thunk**, **Axios**, and **JSON Server** as a mock backend.

---

## Tech Stack

**Frontend**
- React 19 (functional components only)
- Vite
- React Router DOM
- Redux Toolkit + Redux Thunk (via `configureStore`)
- Axios (single shared instance, never called directly in components)
- React Icons
- React Toastify (notifications)
- Plain CSS with a design-token system (`src/index.css`)

**Backend**
- JSON Server (fake REST API backed by `db.json`)

---

## Features

- Full CRUD for blogs and categories
- Home page with hero, stats, featured blogs and latest blogs
- Blog listing with **search**, **category/status filters**, **sorting**, and **pagination** (10 per page)
- Blog details page with related posts and a comments section
- Add / Edit blog forms with client-side validation and an auto-generated slug
- Like and bookmark actions
- Custom delete-confirmation modal
- Loading spinners, skeleton loaders, empty states and a 404 page
- Dark mode toggle
- Fully responsive (desktop, tablet, mobile)

---

## Project Structure

```
src/
  assets/
  components/
    Navbar.jsx / Navbar.css
    Footer.jsx / Footer.css
    BlogCard.jsx / BlogCard.css
    BlogForm.jsx / BlogForm.css      (shared by Add & Edit pages)
    Loader.jsx / Loader.css
    Pagination.jsx / Pagination.css
    SearchBar.jsx / SearchBar.css
    CategoryFilter.jsx / CategoryFilter.css
    ConfirmDeleteModal.jsx / ConfirmDeleteModal.css
    EmptyState.jsx / EmptyState.css
    Hero.jsx / Hero.css
    FeaturedBlogs.jsx / FeaturedBlogs.css
    LatestBlogs.jsx
  pages/
    Home.jsx
    Blogs.jsx
    BlogDetails.jsx / BlogDetails.css
    AddBlog.jsx
    EditBlog.jsx
    Categories.jsx / Categories.css
    NotFound.jsx / NotFound.css
  redux/
    store.js
    features/
      blogs/
        blogSlice.js
        blogThunk.js
      categories/
        categorySlice.js
        categoryThunk.js
  services/
    axiosInstance.js
  utils/
    generateSlug.js
    formatDate.js
    validation.js
  routes/
    AppRoutes.jsx
  App.jsx
  main.jsx
  index.css
db.json
package.json
vite.config.js
index.html
```

---

## Installation & Running

### 1. Install dependencies

```bash
npm install
```

### 2. Start the JSON Server backend (Terminal 1)

```bash
npm run server
```

This runs `json-server --watch db.json --port 3000`, serving the API at `http://localhost:3000`.

### 3. Start the React app (Terminal 2)

```bash
npm run dev
```

Vite will start the app at `http://localhost:5173`.

> Both the backend and frontend must be running at the same time.

---

## API Endpoints

**Blogs**
```
GET    /blogs
GET    /blogs/:id
POST   /blogs
PUT    /blogs/:id
DELETE /blogs/:id
```

**Categories**
```
GET    /categories
POST   /categories
PUT    /categories/:id
DELETE /categories/:id
```

---

## Routing

| Path              | Page          |
|-------------------|---------------|
| `/`                | Home          |
| `/blogs`           | Blog listing  |
| `/blogs/:id`       | Blog details  |
| `/add-blog`        | Add blog      |
| `/edit-blog/:id`   | Edit blog     |
| `/categories`      | Categories    |
| `*`                 | 404 Not Found |

---

## Notes on Architecture

- **No component calls Axios directly.** Every request goes through `services/axiosInstance.js` and is dispatched via a Redux Thunk in `redux/features/*/*.Thunk.js`.
- **State lives entirely in Redux Toolkit slices** (`blogSlice`, `categorySlice`), including search, filter, sort and pagination state for the blog list.
- **Forms are validated client-side** in `utils/validation.js` before any network request fires.
- **BlogForm** is a single shared component reused by both the Add and Edit pages to avoid duplicated markup and validation logic.

---

## Screenshots

_Add your own screenshots here after running the app locally:_

- `Home Page` — ![home](screenshots/home.png)
- `Blog Listing` — ![blogs](screenshots/blogs.png)
- `Blog Details` — ![details](screenshots/details.png)
- `Add Blog` — ![add](screenshots/add-blog.png)
- `Categories` — ![categories](screenshots/categories.png)

---

## License

Built for educational purposes as part of a React project assignment.
