import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex justify-between items-center">

        <h2 className="text-3xl font-bold text-black cursor-pointer">
          Portfolio<span className="text-yellow-500">.</span>
        </h2>

        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><a href="#home" className="hover:text-yellow-500 transition">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-500 transition">About</a></li>
          <li><a href="#projects" className="hover:text-yellow-500 transition">Projects</a></li>
          <li><a href="#services" className="hover:text-yellow-500 transition">Services</a></li>
          <li><a href="#contact" className="hover:text-yellow-500 transition">Contact</a></li>
        </ul>

        <button className="hidden md:block bg-black text-white px-6 py-3 rounded-full hover:bg-yellow-500 hover:text-black transition duration-300">
          Hire Me
        </button>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col items-center py-6 gap-5 font-medium">
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;