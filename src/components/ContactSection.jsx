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

    const text = `Hello KE Web Studio,

Name: ${formData.name}

Email: ${formData.email}

Project Details:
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
            Let's Work Together
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Have a project in mind? Let's connect and build
            something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">

          {/* LEFT CARD */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-[30px] p-8 md:p-10"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-5">
              Get In Touch
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              Available for business websites, portfolio websites,
              consultancy websites, salon websites, cafe websites,
              landing pages and custom frontend development.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex flex-wrap gap-5 mb-10">

              <a
                href="mailto:info@kewebstudio.com"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <Mail size={26} color="#EA4335" />
              </a>

              <a
                href="https://github.com/kewebstudio"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaGithub size={26} color="#ffffff" />
              </a>

              <a
                href="https://instagram.com/kewebstudio_"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaInstagram size={26} color="#E4405F" />
              </a>

              <a
                href="https://wa.me/916305058976"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-2xl bg-white/5 border border-cyan-500/10 flex items-center justify-center hover:scale-110 hover:border-cyan-400 transition"
              >
                <FaWhatsapp size={26} color="#25D366" />
              </a>

            </div>

            {/* CONTACT INFO */}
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

          {/* RIGHT CARD */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-[30px] p-8"
          >
            <h3 className="text-2xl font-bold mb-6">
              Send Message
            </h3>

            <form
              onSubmit={handleWhatsApp}
              className="space-y-5"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-[#0D1B2A] border border-cyan-500/10 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0D1B2A] border border-cyan-500/10 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-[#0D1B2A] border border-cyan-500/10 rounded-xl p-4 outline-none focus:border-cyan-400"
              />

              <button
                type="submit"
                className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition"
              >
                Send Message on WhatsApp
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;