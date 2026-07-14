import { motion } from "framer-motion";
import { Briefcase, Rocket, Globe } from "lucide-react";

const experiences = [
  {
    year: "2024 - Present",
    title: "Founder & Website Developer",
    company: "KE Web Studio",
    icon: <Rocket size={28} />,
    description:
      "Building modern, responsive and professional websites for businesses, startups and personal brands. Specializing in React development, website design, performance optimization and custom web solutions.",
  },
  {
    year: "2023 - Present",
    title: "Freelance Website Developer",
    company: "Independent Projects",
    icon: <Briefcase size={28} />,
    description:
      "Designing and developing websites for cafés, restaurants, consultancies, salons, farmhouses, e-commerce stores and local businesses with a strong focus on user experience and mobile responsiveness.",
  },
  {
    year: "2022 - Present",
    title: "Website Design & Development",
    company: "Continuous Learning",
    icon: <Globe size={28} />,
    description:
      "Creating real-world website projects, improving modern web development skills, mastering React and Tailwind CSS, and building visually engaging digital experiences.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-5 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My Journey
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            A timeline of my growth as a website developer,
            freelancer and founder of KE Web Studio.
          </p>

        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-cyan-500/20"></div>

          <div className="space-y-12">

            {experiences.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`relative flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >

                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-8 w-8 h-8 rounded-full bg-cyan-400 flex items-center justify-center text-black z-10">
                  {item.icon}
                </div>

                {/* Card */}
                <div className="ml-14 md:ml-0 md:w-[45%]">

                  <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-3xl p-8 hover:border-cyan-400/40 transition duration-300">

                    <span className="inline-block bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
                      {item.year}
                    </span>

                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="text-cyan-400 mt-2 font-medium">
                      {item.company}
                    </p>

                    <p className="text-gray-400 mt-5 leading-relaxed">
                      {item.description}
                    </p>

                  </div>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;