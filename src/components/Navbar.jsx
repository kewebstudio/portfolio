import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#07111F]/80 backdrop-blur-xl border-b border-cyan-500/10">

        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-16 md:h-[72px] flex items-center justify-between">

          <Link to="/">
            <img
              src={logo}
              alt="KE Web Studio"
              className="h-10 md:h-12"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 text-gray-300">

            <Link
              to="/"
              className="hover:text-cyan-400 transition"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-cyan-400 transition"
            >
              About
            </Link>

            <Link
              to="/projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </Link>

          </div>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden md:flex bg-cyan-400 text-black px-5 py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            Let's Talk
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-cyan-400"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-[#07111F] z-40 transition-all duration-300 ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >

        <div className="pt-24 px-8 h-full flex flex-col">

          <p className="text-cyan-400 uppercase tracking-[5px] text-sm mb-4">
            KE Web Studio
          </p>

          {/* Mobile Links */}
          <div className="flex flex-col gap-6 text-xl font-medium">

            <Link
              to="/"
              onClick={closeMenu}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={closeMenu}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              About
            </Link>

            <Link
              to="/projects"
              onClick={closeMenu}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              Contact
            </Link>

          </div>

          {/* Bottom */}
          <div className="mt-auto pb-8">

            <div className="flex gap-4 mb-8">

              <a
                href="mailto:info@kewebstudio.com"
                className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:scale-110 transition duration-300"
              >
                <Mail
                  size={24}
                  color="#EA4335"
                />
              </a>

              <a
                href="https://github.com/kewebstudio"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:scale-110 transition duration-300"
              >
                <FaGithub
                  size={24}
                  color="#ffffff"
                />
              </a>

              <a
                href="https://instagram.com/kewebstudio_"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:scale-110 transition duration-300"
              >
                <FaInstagram
                  size={24}
                  color="#E4405F"
                />
              </a>

              <a
                href="https://wa.me/8309688976"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center hover:scale-110 transition duration-300"
              >
                <FaWhatsapp
                  size={24}
                  color="#25D366"
                />
              </a>

            </div>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="w-full flex justify-center bg-cyan-400 text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition"
            >
              Get In Touch
            </Link>

          </div>

        </div>

      </div>
    </>
  );
};

export default Navbar;