import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-56 bg-[#1e1e2f] min-h-screen text-white p-6 fixed">
      <h2 className="text-xl font-bold mb-8">Tushar's Pokefolio</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/about" className="hover:text-yellow-400">About</Link>
        <Link to="/skills" className="hover:text-yellow-400">Skills</Link>
        <Link to="/projects" className="hover:text-yellow-400">Projects</Link>
        <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
