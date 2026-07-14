import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Megaphone,
} from "lucide-react";

import { FaWordpress } from "react-icons/fa";

import profile from "../assets/profile/profile.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-12 md:py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            About Me
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-3 leading-tight">
            Creative Developer,
            <br />
            UI Designer &
            <span className="text-cyan-400">
              {" "}Digital Marketer
            </span>
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-sm md:text-lg leading-8">
            Creative professional with experience in responsive web
            development, UI design, graphic design, WordPress,
            digital marketing, and SEO fundamentals. Passionate about
            creating engaging digital experiences that combine
            creativity, functionality, and performance.
          </p>

        </motion.div>

        {/* Main */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Desktop Image */}
                    {/* Desktop Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 bg-cyan-500/20 blur-[100px]" />

              <img
                src={profile}
                alt="Evangeline"
                className="
                  relative
                  w-[380px]
                  h-[480px]
                  object-cover
                  rounded-[30px]
                  border
                  border-cyan-500/20
                  shadow-2xl
                "
              />

            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            {/* Mobile Image */}
            <div className="flex justify-center mb-6 lg:hidden">

              <div className="relative">

                <div className="absolute inset-0 bg-cyan-500/20 blur-[40px]" />

                <img
                  src={profile}
                  alt="Evangeline"
                  className="
                    relative
                    w-28
                    h-28
                    object-cover
                    rounded-full
                    border-2
                    border-cyan-400/30
                  "
                />

              </div>

            </div>

            <h3 className="text-2xl md:text-4xl font-bold mb-6 text-center lg:text-left">
              Hi, I'm Evangeline
            </h3>

            <p className="text-gray-400 leading-8 mb-6">
              I'm a Creative Developer with hands-on experience in
              web development, UI design, graphic design,
              WordPress, and digital marketing. I enjoy transforming
              ideas into modern, responsive, and user-friendly
              digital experiences that help businesses establish
              a strong online presence.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              My experience includes building business websites,
              portfolio websites, landing pages, WordPress websites,
              UI layouts, social media creatives, branding materials,
              and promotional designs. I also have knowledge of
              React, TypeScript, Tailwind CSS, JavaScript, HTML,
              CSS, Node.js, Canva, Figma, SEO fundamentals,
              Meta Business Suite, and Amazon Affiliate websites.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5">

              <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5">

                <h4 className="text-cyan-400 text-3xl font-bold">
                  10+
                </h4>

                <p className="text-gray-400 text-sm mt-2">
                  Projects Completed
                </p>

              </div>

              <div className="bg-white/5 border border-cyan-500/10 rounded-2xl p-5">

                <h4 className="text-cyan-400 text-3xl font-bold">
                  10+
                </h4>

                <p className="text-gray-400 text-sm mt-2">
                  Technical Skills
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Services */}
                {/* Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">

          {/* Web Development */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition-all duration-300"
          >

            <Code2
              size={42}
              className="text-cyan-400 mb-5"
            />

            <h4 className="text-xl font-semibold mb-3">
              Web Development
            </h4>

            <p className="text-gray-400 text-sm leading-7">
              Building responsive websites using React,
              TypeScript, JavaScript, HTML, CSS,
              Tailwind CSS, WordPress, and modern
              web technologies with clean,
              scalable development practices.
            </p>

          </motion.div>

          {/* UI & Graphic Design */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition-all duration-300"
          >

            <Palette
              size={42}
              className="text-cyan-400 mb-5"
            />

            <h4 className="text-xl font-semibold mb-3">
              UI & Graphic Design
            </h4>

            <p className="text-gray-400 text-sm leading-7">
              Designing modern user interfaces,
              branding materials, social media
              creatives, layouts, wireframes,
              prototypes, and engaging visual
              experiences using Figma and Canva.
            </p>

          </motion.div>

          {/* WordPress & SEO */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition-all duration-300"
          >

            <FaWordpress
              size={42}
              className="text-cyan-400 mb-5"
            />

            <h4 className="text-xl font-semibold mb-3">
              WordPress & SEO
            </h4>

            <p className="text-gray-400 text-sm leading-7">
              Developing WordPress websites,
              managing website content,
              implementing SEO best practices,
              and optimizing websites for
              performance and visibility.
            </p>

          </motion.div>

          {/* Digital Marketing */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition-all duration-300"
          >

            <Megaphone
              size={42}
              className="text-cyan-400 mb-5"
            />

            <h4 className="text-xl font-semibold mb-3">
              Digital Marketing
            </h4>

            <p className="text-gray-400 text-sm leading-7">
              Experience with Meta Business
              Suite, social media marketing,
              Amazon Affiliate websites,
              promotional content creation,
              and online brand growth.
            </p>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;