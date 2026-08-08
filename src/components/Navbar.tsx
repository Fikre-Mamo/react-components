import { FaSearch, FaSun, FaMoon, FaMonero } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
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
      <header className="sticky top-0 z-50 bg-white mt-6">
        {/* Navbar */}
        <nav className="flex items-center justify-between py-3 px-7">
          {/* Logo */}
          <p className="logo">FIKRE</p>
          {/* Navbar List */}
          <ul className="flex gap-10 items-center justify-center py-2 bg-black text-white px-5 rounded-3xl">
            {navigation.map((nav, index) => (
              <Link className="rounded-md px-2 py-1 hover:bg-white hover:text-black transition duration-300 ease-in-out" to={nav.href} key={index}>
                {nav.name}
              </Link>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            {/* <div className="flex items-center bg-neutral-800 p-3 rounded-xl">
              <input
                type="text"
                placeholder="search"
                className="bg-[#252525] text-neutral-200 border-none outline-none focus:outline-none focus:ring-0"
              />
              <Link to="/Home">
                <FaSearch className="text-white" />
              </Link>
            </div> */}
            {/* button dark mode toggle */}
            <p className="font-bold rounded-full border border-neutral-300 px-6 py-3 transition hover:bg-neutral-100">Available</p>
            <button
              className="text-xl cursor-pointer"
              onClick={() => {
                setDarkMode(!darkMode);
              }}
            >
              {darkMode ? (
                <FaMoon className="text-neutral-200" />
              ) : (
                <FaSun className="text-amber-400" />
              )}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};
