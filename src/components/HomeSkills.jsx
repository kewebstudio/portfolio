import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaWordpress,
  FaGitAlt,
  FaFigma,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiTypescript,
  SiCanva,
  SiGoogle,
  SiMeta,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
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
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "WordPress",
    icon: FaWordpress,
    color: "#21759B",
  },
  {
    name: "Figma",
    icon: FaFigma,
    color: "#F24E1E",
  },
  {
    name: "Canva",
    icon: SiCanva,
    color: "#00C4CC",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F1502F",
  },
  {
    name: "SEO",
    icon: SiGoogle,
    color: "#4285F4",
  },
  {
    name: "Meta Business",
    icon: SiMeta,
    color: "#0467DF",
  },
];

const HomeSkills = () => {
  return (
    <section className="py-12 md:py-24 px-5 md:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 md:mb-16">

          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Technical Skills
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Skills & Technologies
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Technologies, tools, and platforms I use to build
            responsive websites, modern user interfaces,
            and digital experiences.
          </p>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="group bg-white/5 border border-cyan-500/10 rounded-3xl p-6 text-center hover:-translate-y-2 hover:border-cyan-400/40 transition-all duration-300"
              >

                <Icon
                  size={46}
                  style={{ color: skill.color }}
                  className="mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                />

                <h3 className="text-sm md:text-base font-semibold text-white">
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