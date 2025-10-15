import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">ECO RENTAL</div>

        {/* Hamburger button - shown on small screens */}
        <button
          className="sm:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 fill-current"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.364 5.636a1 1 0 00-1.414-1.414L12 9.172 7.05 4.222a1 1 0 00-1.414 1.414L10.586 12l-4.95 4.95a1 1 0 001.414 1.414L12 14.828l4.95 4.95a1 1 0 001.414-1.414L13.414 12l4.95-4.95z"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M4 5h16v2H4V5zm0 6h16v2H4v-2zm0 6h16v2H4v-2z"
              />
            )}
          </svg>
        </button>

        {/* Nav Links */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } sm:flex sm:items-center sm:gap-6`}
        >
          <Link
            to="/"
            className="block px-2 py-1 hover:text-gray-300 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/cars"
            className="block px-2 py-1 hover:text-gray-300 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Car List
          </Link>
          <Link
            to="/filter"
            className="block px-2 py-1 hover:text-gray-300 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Filter
          </Link>
          <Link
            to="/booking"
            className="block px-2 py-1 hover:text-gray-300 transition-colors duration-200"
            onClick={() => setIsOpen(false)}
          >
            Booking Form
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
