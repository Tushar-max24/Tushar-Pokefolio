import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ toggleTheme }) => {
  const [theme, setTheme] = useState("dark");

  const handleToggle = () => {
    const nextTheme =
      theme === "dark" ? "light" : theme === "light" ? "rocket" : "dark";
    setTheme(nextTheme);
    toggleTheme(nextTheme);
  };

  const handleRocketMode = () => {
    setTheme("rocket");
    toggleTheme("rocket");
  };

  return (
    <nav className="bg-pokeblue text-white p-4 flex justify-between items-center shadow-lg z-50">
      {/* Left: Logo + Site Title */}
      <div className="flex items-center space-x-2">
        <img
          src="/assets/poke1.png"
          alt="logo"
          className="w-8 animate-spin-slow"
        />
        <span className="text-pokeyellow font-bold text-xl">
          Tushar's Pokéfolio
        </span>
      </div>

      {/* Center: Navigation Links */}
      <div className="hidden md:flex space-x-6 font-semibold">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/resume">Resume</Link>
      </div>

      {/* Right: Theme Toggle + Rocket Mode */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleToggle}
          className="bg-pokeyellow text-darkbg px-3 py-1 rounded shadow hover:scale-105 transition"
        >
          Toggle Theme
        </button>

        <button
          onClick={handleRocketMode}
          className="bg-purple-800 text-white px-3 py-1 rounded shadow hover:bg-purple-600 transition"
        >
          👾 Rocket Mode
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
