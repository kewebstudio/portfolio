import { motion } from "framer-motion";
import {
  skillsData,
  skillStats,
} from "../data/skillsData";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Skills Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Skills & Tools
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Technologies I Use
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 text-sm md:text-base">
            Modern frontend technologies and tools used to build
            responsive, scalable and user-friendly web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">

          {skillsData.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                viewport={{ once: true }}
                className="group bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  className="mb-4 group-hover:scale-110 transition duration-300"
                  style={{ color: skill.color }}
                >
                  <Icon size={42} />
                </div>

                <h3 className="font-medium text-center text-sm md:text-base">
                  {skill.name}
                </h3>
              </motion.div>
            );
          })}

        </div>

        {/* Stats Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16 md:mt-24 mb-8 md:mb-12"
        >
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Highlights
          </p>

          <h3 className="text-3xl md:text-4xl font-bold mt-3">
            Project Achievements
          </h3>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            Delivering modern, responsive and high-quality websites
            focused on performance, usability and business growth.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">

          {skillStats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-3xl p-5 md:p-6 text-center hover:border-cyan-400/40 transition"
            >
              <h3 className="text-cyan-400 text-3xl md:text-4xl font-bold">
                {stat.value}
              </h3>

              <p className="text-gray-400 mt-2 text-sm md:text-base">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;