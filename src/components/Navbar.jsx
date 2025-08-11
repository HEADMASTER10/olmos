import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaDumbbell } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-900/95 backdrop-blur-md shadow-2xl py-1" : "bg-transparent py-2"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-xl sm:text-2xl font-bold text-amber-400">
          <FaDumbbell className="text-2xl sm:text-3xl" />
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            OLMOS
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 lg:space-x-8">
          {[
            { path: "/", label: "Bosh sahifa" },
            { path: "/about", label: "Haqimizda" },
            { path: "/contact", label: "Bog'lanish" }
          ].map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-300 font-medium relative group text-sm lg:text-base"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="Toggle menu"
          className="md:hidden text-gray-300 hover:text-amber-400 focus:outline-none transition-colors duration-300 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-gray-900/95 backdrop-blur-md shadow-2xl"
        >
          <div className="flex flex-col py-2 px-4 sm:px-6 space-y-1">
            {[
              { path: "/", label: "Bosh sahifa" },
              { path: "/about", label: "Haqimizda" },
              { path: "/contact", label: "Bog'lanish" }
            ].map((item, index) => (
              <Link
                key={index}
                to={item.path}
                className="text-gray-300 hover:text-amber-400 transition-colors duration-300 font-medium py-3 border-b border-gray-800 text-base"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
