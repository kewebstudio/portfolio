import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, X } from "lucide-react";

import horizonProperties from "../assets/projects/real-estate.jpg";
import hyderabadPickles from "../assets/projects/pickles.jpg";
import brewhaven from "../assets/projects/brewhaven.jpg";
import farmhouse from "../assets/projects/farmhouse.jpg";

const FeaturedProjects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      title: "Horizon Properties",
      slug: "horizon-properties",
      category: "Real Estate Website",
      image: horizonProperties,
      description:
        "Premium real estate website featuring luxury property listings, enquiry forms and consultation booking.",
      tech: ["React", "Tailwind", "Vite"],
      demo: "https://horizon-properties.kewebstudio.com",
    },
    {
      title: "Hyderabad Pickles",
      slug: "hyderabad-pickles",
      category: "E-Commerce Website",
      image: hyderabadPickles,
      description:
        "Modern e-commerce platform with shopping cart, wishlist and WhatsApp ordering.",
      tech: ["React", "Tailwind", "Vite"],
      demo: "https://hyderabad-pickles.kewebstudio.com",
    },
    {
      title: "BrewHaven",
      slug: "brewhaven",
      category: "Cafe Website",
      image: brewhaven,
      description:
        "Coffee shop website with menu showcase, reservations and gallery.",
      tech: ["React", "Tailwind", "Vite"],
      demo: "https://brewhaven.kewebstudio.com",
    },
    {
      title: "Farmhouse Website",
      slug: "farmhouse",
      category: "Luxury Farmhouse",
      image: farmhouse,
      description:
        "Luxury farmhouse booking website with facilities, gallery and enquiry system.",
      tech: ["React", "Tailwind", "Vite"],
      demo: "https://farmhouse-website.kewebstudio.com",
    },
  ];

  return (
    <>
      <section className="py-14 md:py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-12">
            <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
              Featured Projects
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mt-3">
              Selected Work
            </h2>

            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              A selection of professional websites built for businesses and brands.
            </p>
          </div>

          {/* Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {projects.map((project) => (
              <div
                key={project.slug}
                className="group bg-white/5 border border-cyan-500/10 rounded-3xl overflow-hidden hover:border-cyan-400/30 transition-all duration-300"
              >

                {/* Clickable Image */}
                <div
                  className="overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(project.image)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="p-6">

                  <span className="inline-block bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm mb-4">
                    {project.category}
                  </span>

                  <h3 className="text-2xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">

                    <Link
                      to={`/projects/${project.slug}`}
                      className="flex-1 bg-cyan-400 text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition"
                    >
                      View Project
                      <ArrowRight size={18} />
                    </Link>

                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 border border-cyan-400 text-cyan-400 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-cyan-400 hover:text-black transition"
                    >
                      <ExternalLink size={18} />
                      Demo
                    </a>

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* View More */}
          <div className="text-center mt-12">

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
            >
              View More Projects
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white"
            onClick={() => setSelectedImage(null)}
          >
            <X size={36} />
          </button>

          <img
            src={selectedImage}
            alt="Preview"
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default FeaturedProjects;