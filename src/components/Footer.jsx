import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold">
              Portfolio<span className="text-yellow-400">.</span>
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Designing beautiful digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-base">
            <li>
              <a href="#home" className="hover:text-yellow-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-yellow-400 transition">
                About
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-yellow-400 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-400 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-yellow-400 transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex justify-center gap-5 text-2xl">
            <a href="#" className="hover:text-yellow-400 transition">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              <FaTwitter />
            </a>
          </div>

        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-center text-gray-400 text-sm">
          © 2025 Portfolio. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;