import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
} from "react-icons/fa";

import { SiTailwindcss } from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "#68A063",
  },
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
];

const HomeSkills = () => {
  return (
    <section className="py-12 md:py-24 px-5 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Main Skills
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Technologies I Use
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="bg-white/5 border border-cyan-500/10 rounded-3xl p-5 md:p-8 text-center hover:-translate-y-2 hover:border-cyan-400/30 transition-all duration-300"
              >
                <Icon
                  size={42}
                  style={{ color: skill.color }}
                  className="mx-auto mb-3 md:mb-4"
                />

                <h3 className="text-sm md:text-base font-medium">
                  {skill.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeSkills;