import React from "react";

const Navber = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg logo-box-gradient flex items-center justify-center text-white font-bold text-xs tracking-wide shadow-sm">
            DS
          </div>
          <span className="text-lg font-extrabold text-slate-900">
            Dev <span className="text-pink-600">Stack</span>
          </span>
        </a>
        <nav className="flex items-center gap-8 text-sm font-medium">
          <a href="#home" className="text-pink-600 font-semibold">
            Home
          </a>
          <a href="#technologies" className="text-gray-500 hover:text-gray-900 transition">
            Technologies
          </a>
          <a href="#projects" className="text-gray-500 hover:text-gray-900 transition">
            Projects
          </a>
          <a href="#about" className="text-gray-500 hover:text-gray-900 transition">
            About
          </a>
          <a href="#contact" className="text-gray-500 hover:text-gray-900 transition">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-6">
          <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition cursor-pointer">
            Sign In
          </button>
          <button className="signup-btn-gradient text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer">
            Sign Up
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navber;