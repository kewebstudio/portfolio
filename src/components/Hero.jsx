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
      {/* Optimized Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ willChange: "transform" }}
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-400 text-xs md:text-sm mb-4">
              KE Web Studio • Professional Website Solutions
            </span>

            <h1 className="font-bold leading-tight">

              <span className="block text-4xl md:text-6xl text-white">
                Hi, I'm
              </span>

              <span className="block mt-1 text-4xl md:text-7xl bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Evangeline
              </span>

              <p className="mt-2 text-cyan-400 text-lg md:text-2xl font-medium">
                Founder of KE Web Studio
              </p>

              <div className="mt-3 min-h-[45px] md:min-h-[60px] flex items-center">
                <span className="text-lg md:text-3xl text-gray-300 font-semibold">
                  <TypeAnimation
                    sequence={[
                      "Professional Website Developer",
                      2000,
                      "Business Website Specialist",
                      2000,
                      "React & Tailwind Developer",
                      2000,
                      "Responsive Website Expert",
                      2000,
                      "Freelance Website Developer",
                      2000,
                    ]}
                    speed={50}
                    repeat={Infinity}
                  />
                </span>
              </div>

            </h1>

            <p className="mt-4 text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
              I design and develop modern, responsive websites for
              businesses, cafes, salons, farmhouses, consultancies,
              e-commerce brands and personal portfolios.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">

              <button
                onClick={() => navigate("/projects")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
              >
                View Projects
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-cyan-400 text-cyan-400 px-8 py-4 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition-all duration-300"
              >
                Contact Me
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-8">

              <div>
                <h3 className="text-2xl md:text-5xl font-bold text-cyan-400">
                  10+
                </h3>

                <p className="text-gray-500 text-xs md:text-sm mt-1">
                  Projects Built
                </p>
              </div>

              <div>
                <h3 className="text-2xl md:text-5xl font-bold text-cyan-400">
                  100%
                </h3>

                <p className="text-gray-500 text-xs md:text-sm mt-1">
                  Responsive
                </p>
              </div>

              <div>
                <h3 className="text-2xl md:text-5xl font-bold text-cyan-400">
                  24/7
                </h3>

                <p className="text-gray-500 text-xs md:text-sm mt-1">
                  Support
                </p>
              </div>

            </div>

          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            style={{ willChange: "transform" }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 bg-cyan-500 blur-[60px] opacity-25" />

              <div className="relative bg-gradient-to-b from-[#0F1F33] to-[#07111F] border border-cyan-500/20 rounded-[40px] p-8 shadow-2xl">
                <img
                  src={logo}
                  alt="KE Web Studio"
                  loading="eager"
                  decoding="async"
                  width="400"
                  height="260"
                  className="w-[400px]"
                />
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;