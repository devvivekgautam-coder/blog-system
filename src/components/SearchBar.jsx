import { FiSearch } from "react-icons/fi";
import "./SearchBar.css";

function SearchBar({ value, onChange, placeholder = "Search by title, author or description..." }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search blogs"
      />
    </div>
  );
}

export default SearchBar;
