import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate();

  // Toggle theme function
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // Apply theme class to body and store in localStorage
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    navigate(`/?search=${search}`);
    setSearch("");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <Link to="/" style={{ textDecoration: "none" }}>
          <h1 className="app-logo">🎥 Flexify</h1>
        </Link>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        <button onClick={toggleTheme}>Theme</button>
      </div>
    </nav>
  );
}

export default Navbar;
