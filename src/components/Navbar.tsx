import { FaSearch, FaSun, FaMoon, FaMonero } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
  { name: "Certifications", href: "/Certifications" },
];

export const Navbar = () => {
  // toggle Icons in dark mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-3">
          {/* Logo */}
          <a href="/" className="logo cursor-pointe">FIKRE</a>
          {/* Navbar List */}
          <ul className="flex gap-10 items-center justify-center py-2">
            {navigation.map((nav, index) => (
              <Link className="rounded-md px-2 py-1 hover:bg-indigo-600 hover:text-white transition duration-300 ease-in-out" to={nav.href} key={index}>
                {nav.name}
              </Link>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            <p className="text-xs font-semibold rounded-full border border-neutral-300 px-4 py-2  transition duration-300 ease-in-out hover:bg-indigo-600 hover:text-white">Available</p>
          </div>
        </nav>
      </header>
    </>
  );
};
