import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Search } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { projectsData } from "../data/projectsData";

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [selectedImage, setSelectedImage] =
    useState(null);

  const filteredProjects = projectsData.filter(
  (project) => {
    const matchesSearch =
      project.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      project.category
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||

      (selectedCategory === "Business" &&
        [
          "Abroad Consultancy",
          "Beauty Salon",
          "Real Estate Website",
        ].includes(project.category)) ||

      (selectedCategory === "Photography" &&
        project.category === "Photography Website") ||

      (selectedCategory === "E-Commerce" &&
        project.category === "E-Commerce Website") ||

      (selectedCategory === "Hospitality" &&
        [
          "Cafe Website",
          "Luxury Farmhouse",
        ].includes(project.category)) ||

      (selectedCategory === "Events" &&
  [
    "Wedding Website",
    "Event Management Website",
  ].includes(project.category));
  
    return matchesSearch && matchesCategory;
  }
);

  return (
    <section
  id="projects"
  className="py-12 md:py-20 px-5 md:px-10"
>
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="text-cyan-400 uppercase tracking-[4px] text-xs md:text-sm">
            My Projects
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mt-3 md:mt-4">
            Featured Work
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-4 text-sm md:text-base">
            A collection of websites and web applications I've
            designed and developed using modern technologies.
          </p>
        </motion.div>

        {/* Search + Filters */}
        <div className="max-w-3xl mx-auto mb-12">

          {/* Search */}
          <div className="relative mb-6">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
            />

            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="
                w-full
                h-14
                pl-12
                pr-4
                rounded-2xl
                bg-white/5
                backdrop-blur-xl
                border border-cyan-500/20
                text-white
                placeholder:text-gray-500
                focus:outline-none
                focus:border-cyan-400
                focus:shadow-[0_0_25px_rgba(34,211,238,0.25)]
                transition-all
              "
            />
          </div>

          {/* Filters */}
          <div className="flex justify-center">
  <div className="inline-flex bg-white/5 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-1.5 gap-1 flex-wrap justify-center">

    {[
      "All",
      "Business",
      "Photography",
      "E-Commerce",
      "Hospitality",
      "Events",
    ].map((item) => (
      <button
        key={item}
        onClick={() => setSelectedCategory(item)}
        className={`
          px-4 md:px-5
          py-2.5
          rounded-xl
          text-xs md:text-sm
          font-medium
          transition-all
          duration-300
          ${
            selectedCategory === item
              ? "bg-cyan-400 text-black shadow-lg shadow-cyan-500/30"
              : "text-gray-400 hover:text-white"
          }
        `}
      >
        {item}
      </button>
    ))}

  </div>
</div>
</div>
        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">

          {filteredProjects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="
                group
                bg-white/5
                backdrop-blur-xl
                border
                border-cyan-500/10
                rounded-3xl
                overflow-hidden
                hover:border-cyan-400/40
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div
  className="overflow-hidden cursor-pointer"
  onClick={() => setSelectedImage(project.image)}
>

  <img
  src={project.image}
  alt={project.title}
  loading="lazy"
  decoding="async"
  fetchPriority="low"
  width="600"
  height="400"
  className="
    w-full
    h-52
    md:h-64
    object-cover
    group-hover:scale-110
    transition
    duration-700
  "
/>

</div>


              {/* Content */}
              <div className="p-5 md:p-8">

                <span
                  className={`inline-block bg-gradient-to-r ${project.color} text-black text-xs font-bold px-4 py-2 rounded-full mb-4`}
                >
                  {project.category}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-5 text-sm md:text-base">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 md:gap-3 mb-6">

                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-3
                        py-2
                        rounded-full
                        bg-cyan-500/10
                        text-cyan-400
                        text-xs
                        md:text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1
                      bg-cyan-400
                      text-black
                      font-semibold
                      py-3
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:scale-[1.02]
                      transition
                    "
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1
                      border
                      border-cyan-400
                      text-white
                      font-semibold
                      py-3
                      rounded-xl
                      flex
                      items-center
                      justify-center
                      gap-2
                      hover:bg-cyan-400
                      hover:text-black
                      transition
                    "
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {selectedImage && (
  <div
    className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
    onClick={() => setSelectedImage(null)}
  >
    <img
      src={selectedImage}
      alt="Preview"
      loading="eager"
      decoding="async"
      width="1200"
      height="800"
      className="max-w-full max-h-[90vh] rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    />

    <button
      className="absolute top-6 right-6 text-white text-4xl"
      onClick={() => setSelectedImage(null)}
    >
      ×
    </button>
  </div>
)}

    </section>
  );
}

export default Projects;