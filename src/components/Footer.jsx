import { ArrowUp } from "lucide-react";

import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { HiOutlineMail } from "react-icons/hi";

import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-cyan-500/10 bg-[#07111F]">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">

        {/* Top */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <div className="text-center lg:text-left">

            <img
              src={logo}
              alt="KE Web Studio"
              className="h-14 mx-auto lg:mx-0"
            />

            <p className="mt-2 text-sm text-gray-400 max-w-md leading-7">
  Creating responsive websites, intuitive UI/UX designs,
  creative graphics, and digital marketing solutions that
  help businesses build a strong online presence.
</p>

          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-400">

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

          {/* Social Icons */}
          <div className="flex items-center gap-4">

            <a
              href="mailto:info@kewebstudio.com"
              className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:scale-110 transition"
            >
              <HiOutlineMail
                size={22}
                color="#EA4335"
              />
            </a>

            <a
              href="https://github.com/kewebstudio"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:scale-110 transition"
            >
              <FaGithub
                size={22}
                color="#ffffff"
              />
            </a>

            <a
              href="https://instagram.com/kewebstudio_"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:scale-110 transition"
            >
              <FaInstagram
                size={22}
                color="#E4405F"
              />
            </a>

            <a
              href="https://wa.me/916305058976"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:scale-110 transition"
            >
              <FaWhatsapp
                size={22}
                color="#25D366"
              />
            </a>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-cyan-500/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} KE Web Studio. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="bg-cyan-400 text-black p-2.5 rounded-full hover:scale-110 transition duration-300"
          >
            <ArrowUp size={18} />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;