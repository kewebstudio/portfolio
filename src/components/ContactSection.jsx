import { useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaGithub,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();

    const text = `Hello Evangeline,

Name: ${formData.name}

Email: ${formData.email}

Project / Requirement:
${formData.message}`;

    window.open(
      `https://wa.me/916305058976?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section
      id="contact"
      className="py-12 md:py-24 px-5 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Contact
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Let's Build Something Great
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Looking for a Web Developer, UI Designer, or Digital
            Marketing support? I'd love to discuss your ideas
            and help bring them to life.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">

          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-[30px] p-8 md:p-10"
          >

            <h3 className="text-2xl md:text-3xl font-bold mb-5">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              I'm available for web development, responsive website
              design, WordPress websites, UI design, landing pages,
              portfolio websites, and digital marketing support.
              Whether you're starting a new project or improving an
              existing one, I'd be happy to help.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-5 mb-10">

              <a
                href="mailto:info@kewebstudio.com"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <Mail
                  size={26}
                  color="#EA4335"
                />
              </a>

              <a
                href="https://github.com/kewebstudio"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaGithub
                  size={26}
                  color="#ffffff"
                />
              </a>

              <a
                href="https://instagram.com/kewebstudio_"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaInstagram
                  size={26}
                  color="#E4405F"
                />
              </a>

              <a
                href="https://wa.me/916305058976"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaWhatsapp
                  size={26}
                  color="#25D366"
                />
              </a>

            </div>

            {/* Contact Info */}
            <div className="space-y-5">

              <div className="flex items-center gap-4 text-gray-300">
                <MapPin
                  size={22}
                  className="text-cyan-400"
                />
                <span>Hyderabad, Telangana, India</span>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <Mail
                  size={22}
                  className="text-cyan-400"
                />
                <span>info@kewebstudio.com</span>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <FaWhatsapp
                  size={22}
                  color="#25D366"
                />
                <span>+91 6305058976</span>
              </div>

            </div>

          </motion.div>
                    {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-[30px] p-8 md:p-10"
          >

            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Let's Discuss Your Project
            </h3>

            <p className="text-gray-400 mb-8 leading-relaxed">
              Fill out the form below and I'll get back to you through
              WhatsApp to discuss your project requirements.
            </p>

            <form
              onSubmit={handleWhatsApp}
              className="space-y-5"
            >

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-cyan-500/10 bg-[#0D1B2A] p-4 text-white placeholder:text-gray-500 outline-none transition focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-cyan-500/10 bg-[#0D1B2A] p-4 text-white placeholder:text-gray-500 outline-none transition focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Project Details
                </label>

                <textarea
                  rows="6"
                  name="message"
                  placeholder="Tell me about your project, requirements, or how I can help..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-cyan-500/10 bg-[#0D1B2A] p-4 text-white placeholder:text-gray-500 outline-none transition focus:border-cyan-400 resize-none"
                />

              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-400 py-4 font-bold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-cyan-300"
              >
                Send via WhatsApp
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;