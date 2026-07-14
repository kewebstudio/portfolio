import { useParams } from "react-router-dom";
import { projectsData } from "../data/projectsData";

const ProjectDetails = () => {
  const { slug } = useParams();

  const project = projectsData.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Project Not Found
        </h1>
      </div>
    );
  }

  return (
    <section className="pt-32 pb-20 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">

        <img
          src={project.image}
          alt={project.title}
          loading="eager"
          decoding="async"
          width="1200"
          height="700"
          className="w-full rounded-3xl mb-10"
        />

        <h1 className="text-5xl font-bold mb-6">
          {project.title}
        </h1>

        <p className="text-gray-400 text-lg mb-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold"
          >
            Live Demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="border border-cyan-400 px-6 py-3 rounded-xl font-semibold"
          >
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
};

export default ProjectDetails;