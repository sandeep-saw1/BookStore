import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faCloudMoon,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import LoginModal from "./Login";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="w-full shadow-md bg-white dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <div className="flex justify-between items-center h-[70px] px-6 md:px-16">
        {/* Logo */}
        <h2 className="font-bold text-xl">BookStore</h2>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {/* Nav Links */}
          <ul className="flex gap-5 items-center font-medium">
            <li><Link to="/" className="hover:text-gray-500 dark:hover:text-gray-300">Home</Link></li>
            <li><Link to="/course" className="hover:text-gray-500 dark:hover:text-gray-300">Course</Link></li>
            <li><Link to="/contact" className="hover:text-gray-500 dark:hover:text-gray-300">Contact</Link></li>
            <li><Link to="/about" className="hover:text-gray-500 dark:hover:text-gray-300">About</Link></li>
          </ul>

          {/* Search Bar */}
          <div className="flex items-center border rounded px-2 dark:border-gray-600">
            <input
              type="text"
              placeholder="Search now"
              className="outline-none px-2 bg-transparent dark:text-white"
            />
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white cursor-pointer"
            />
          </div>

          {/* 🌙 Dark Mode Toggle */}
          <FontAwesomeIcon
            icon={faCloudMoon}
            className="text-purple-600 text-xl hover:text-purple-800 cursor-pointer"
            onClick={() => setDarkMode(!darkMode)}
          />

          {/* ✅ Login Modal */}
          <LoginModal />
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden text-2xl cursor-pointer">
          <FontAwesomeIcon
            icon={isOpen ? faTimes : faBars}
            onClick={() => setIsOpen(!isOpen)}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-5 py-5 bg-gray-100 dark:bg-gray-800 shadow-md">
          <ul className="flex flex-col gap-4 font-medium">
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/course" onClick={() => setIsOpen(false)}>Course</Link></li>
            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
            <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
          </ul>

          {/* Search Bar */}
          <div className="flex items-center border rounded px-2 dark:border-gray-600">
            <input
              type="text"
              placeholder="Search now"
              className="outline-none px-2 bg-transparent dark:text-white"
            />
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white cursor-pointer"
            />
          </div>

          {/* 🌙 Dark Mode Toggle */}
          <FontAwesomeIcon
            icon={faCloudMoon}
            className="text-purple-600 text-xl hover:text-purple-800 cursor-pointer"
            onClick={() => setDarkMode(!darkMode)}
          />

          {/* ✅ Login Modal for mobile */}
          <LoginModal/>
        </div>
      )}
    </div>
  );
};

export default Navbar;
