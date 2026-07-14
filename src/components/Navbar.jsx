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

          {/* Logo */}
          <Link to="/">
            <img
              src={logo}
              alt="KE Web Studio"
              className="h-10 md:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">

            <Link
              to="/"
              className="hover:text-cyan-400 transition duration-300"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-cyan-400 transition duration-300"
            >
              About
            </Link>

            

            <Link
              to="/projects"
              className="hover:text-cyan-400 transition duration-300"
            >
              Projects
            </Link>

            

            <Link
              to="/contact"
              className="hover:text-cyan-400 transition duration-300"
            >
              Contact
            </Link>

          </div>

          {/* Desktop Button */}
          <Link
            to="/contact"
            className="hidden md:flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black hover:scale-105 transition duration-300"
          >
            Let's Talk
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-cyan-400"
          >
            {open ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#07111F] transition-all duration-300 ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >

        <div className="flex h-full flex-col px-8 pt-24">

          <p className="text-cyan-400 uppercase tracking-[5px] text-sm">
            KE Web Studio
          </p>

          <p className="mt-2 text-sm text-gray-400">
  Web Developer • UI Designer • Digital Marketer
</p>

          {/* Mobile Navigation */}
          <div className="mt-10 flex flex-col gap-6 text-xl font-medium">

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

            {/* Social Links */}
            <div className="flex gap-4 mb-8">

              <a
                href="mailto:info@kewebstudio.com"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:border-cyan-400 hover:scale-110 transition-all duration-300"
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
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:border-cyan-400 hover:scale-110 transition-all duration-300"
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
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:border-cyan-400 hover:scale-110 transition-all duration-300"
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
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <FaWhatsapp
                  size={24}
                  color="#25D366"
                />
              </a>

            </div>

            {/* CTA */}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="flex w-full items-center justify-center rounded-xl bg-cyan-400 py-4 font-bold text-black transition-all duration-300 hover:scale-[1.02]"
            >
              Let's Talk
            </Link>

            {/* Footer */}
            <div className="mt-8 border-t border-cyan-500/10 pt-6 text-center">

              <p className="text-sm text-gray-400">
                © 2026 KE Web Studio
              </p>

              <p className="mt-2 text-xs text-gray-500">
                Creative Web Developer • UI Designer • Digital Marketing
              </p>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Navbar;