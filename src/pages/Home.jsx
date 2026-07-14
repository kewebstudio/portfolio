import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import FeaturedProjects from "../components/FeaturedProjects";
import HomeSkills from "../components/HomeSkills";

const Home = () => {
  return (
    <main className="overflow-hidden">

      {/* Hero */}
      <Hero />

      {/* Skills */}
      <HomeSkills />

      {/* Projects */}
      <FeaturedProjects />

      {/* About Preview */}
      <section className="py-16 md:py-24 px-6 lg:px-10">

        <div className="max-w-7xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left */}
            <div>

              <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
                About Me
              </p>

              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                Creating Modern
                <span className="block text-cyan-400">
                  Digital Experiences
                </span>
              </h2>

              <p className="text-gray-400 leading-relaxed text-base md:text-lg mb-8">
                I'm a Frontend Developer and Founder of KE Web Studio,
                specializing in React, Tailwind CSS and modern frontend
                development. I create fast, responsive and visually
                appealing websites for businesses and personal brands.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
              >
                Learn More About Me
              </Link>

            </div>

            {/* Right Stats */}
            <div className="grid grid-cols-2 gap-4 md:gap-5">

              <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 transition">
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">
                  2+
                </h3>

                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  Years Experience
                </p>
              </div>

              <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 transition">
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">
                  10+
                </h3>

                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  Projects Built
                </p>
              </div>

              <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 transition">
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">
                  100%
                </h3>

                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  Responsive Design
                </p>
              </div>

              <div className="bg-white/5 border border-cyan-500/10 rounded-3xl p-6 md:p-8 hover:border-cyan-400/30 transition">
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">
                  24/7
                </h3>

                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  Support
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="pb-16 md:pb-24 px-6 lg:px-10">

        <div className="max-w-7xl mx-auto">

          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-[30px] md:rounded-[40px] p-8 md:p-16 text-center">

            <p className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
              Start A Project
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let's Build Something Amazing
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-base md:text-lg">
              Need a modern portfolio website, business website,
              landing page or custom React application?
              Let's discuss your project.
            </p>

            <Link
              to="/contact"
              className="inline-block bg-cyan-400 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition duration-300"
            >
              Start Your Project
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;