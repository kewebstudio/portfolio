import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#07111F] pt-20 md:pt-24 pb-12"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >

            <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs md:text-sm text-cyan-400 mb-5">
              Web Developer • UI Designer • Digital Marketing
            </span>

            <h1 className="font-bold leading-tight">

              <span className="block text-4xl md:text-6xl text-white">
                Hi, I'm
              </span>

              <span className="block mt-2 text-5xl md:text-7xl bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Evangeline
              </span>

            </h1>

            <h2 className="mt-4 text-xl md:text-3xl font-semibold text-cyan-400">

              <TypeAnimation
                sequence={[
                  "Creative Web Developer",
                  2000,
                  "UI/UX Designer",
                  2000,
                  "WordPress Developer",
                  2000,
                  "Digital Marketing",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />

            </h2>

            <p className="mt-6 max-w-2xl text-base md:text-lg leading-8 text-gray-400">
              I specialize in responsive web development, UI design,
              WordPress, and digital marketing. I build modern,
              user-friendly websites, create engaging interfaces,
              apply SEO best practices, and develop digital experiences
              that help businesses establish a strong online presence.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">

              <button
                onClick={() => navigate("/projects")}
                className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105"
              >
                View Projects
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="rounded-xl border border-cyan-400 px-8 py-4 font-semibold text-cyan-400 transition-all duration-300 hover:bg-cyan-400 hover:text-black"
              >
                Contact Me
              </button>

            </div>

            {/* Quick Stats */}
<div className="mt-10 grid grid-cols-3 gap-6">

  <div>
    <h3 className="text-3xl md:text-5xl font-bold text-cyan-400">
      10+
    </h3>

    <p className="mt-2 text-xs md:text-sm text-gray-500">
      Projects Built
    </p>
  </div>

  <div>
    <h3 className="text-3xl md:text-5xl font-bold text-cyan-400">
      10+
    </h3>

    <p className="mt-2 text-xs md:text-sm text-gray-500">
      Technologies
    </p>
  </div>

  <div>
    <h3 className="text-3xl md:text-5xl font-bold text-cyan-400">
      UI/UX
    </h3>

    <p className="mt-2 text-xs md:text-sm text-gray-500">
      Design Focus
    </p>
  </div>

</div>

          </motion.div>
                    {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-[40px] bg-cyan-500/20 blur-[90px]" />

              {/* Main Card */}
              <div className="relative rounded-[36px] border border-cyan-500/20 bg-gradient-to-br from-[#102238] via-[#0A1829] to-[#07111F] p-10 shadow-[0_30px_90px_rgba(6,182,212,0.18)]">

                <img
                  src={logo}
                  alt="KE Web Studio"
                  loading="eager"
                  decoding="async"
                  width={380}
                  height={380}
                  className="mx-auto w-[320px] xl:w-[380px]"
                />

                <div className="mt-10 space-y-4">

                  <div className="flex items-center justify-between rounded-xl border border-cyan-500/10 bg-white/5 px-5 py-4">
                    <span className="text-gray-400">
                      Web Development
                    </span>

                    <span className="font-semibold text-cyan-400">
                      React.js
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-cyan-500/10 bg-white/5 px-5 py-4">
                    <span className="text-gray-400">
                      UI / UX Design
                    </span>

                    <span className="font-semibold text-cyan-400">
                      Figma
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-cyan-500/10 bg-white/5 px-5 py-4">
                    <span className="text-gray-400">
                      CMS
                    </span>

                    <span className="font-semibold text-cyan-400">
                      WordPress
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-cyan-500/10 bg-white/5 px-5 py-4">
                    <span className="text-gray-400">
                      Styling
                    </span>

                    <span className="font-semibold text-cyan-400">
                      Tailwind CSS
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-cyan-500/10 bg-white/5 px-5 py-4">
                    <span className="text-gray-400">
                      Digital Marketing
                    </span>

                    <span className="font-semibold text-cyan-400">
                      SEO • Meta
                    </span>
                  </div>

                </div>

              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;