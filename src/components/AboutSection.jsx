import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Rocket,
  Globe,
} from "lucide-react";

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

          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Professional Website Developer
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-5 text-sm md:text-lg">
            Designing modern, responsive websites and digital experiences
            that help businesses build a strong online presence and grow.
          </p>
        </motion.div>

        {/* Main Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          {/* Desktop Image Only */}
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

            {/* Mobile Profile Image */}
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

            <p className="text-gray-400 leading-relaxed mb-5">
              I'm a Website Developer and Founder of KE Web Studio,
              specializing in creating modern, responsive and
              high-performing websites using React, Tailwind CSS
              and the latest web technologies.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              I design and develop business websites, portfolio websites,
              landing pages, consultancy websites, e-commerce platforms
              and custom web solutions that combine modern design,
              performance and user experience.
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
                  100%
                </h4>

                <p className="text-gray-400 text-sm mt-2">
                  Mobile Responsive
                </p>
              </div>

            </div>

          </motion.div>

        </div>

        {/* Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-16">

          <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition">
            <Code2 size={40} className="text-cyan-400 mb-4" />
            <h4 className="font-semibold mb-3">
              Website Development
            </h4>
            <p className="text-gray-400 text-sm">
              Professional websites built with modern technologies
              and clean development practices.
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition">
            <Palette size={40} className="text-cyan-400 mb-4" />
            <h4 className="font-semibold mb-3">
              UI / UX Design
            </h4>
            <p className="text-gray-400 text-sm">
              Modern, intuitive and visually engaging user experiences.
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition">
            <Globe size={40} className="text-cyan-400 mb-4" />
            <h4 className="font-semibold mb-3">
              Business Websites
            </h4>
            <p className="text-gray-400 text-sm">
              Websites that help businesses establish a strong online presence.
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 hover:border-cyan-400/40 transition">
            <Rocket size={40} className="text-cyan-400 mb-4" />
            <h4 className="font-semibold mb-3">
              Performance & SEO
            </h4>
            <p className="text-gray-400 text-sm">
              Fast, optimized and scalable websites built for growth.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;