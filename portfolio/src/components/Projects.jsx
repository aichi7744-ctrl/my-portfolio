import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Netflix Clone",
    tech: "React.js, Tailwind CSS, Firebase Auth, Firestore",
    image:
      "https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/227_Netflix_logo-512.png",
    github: "https://github.com/aichi7744-ctrl/netflix-clone-repo",
    live: "https://clone-netflix-zeta-two.vercel.app/",
  },
  {
    title: "Resume Builder",
    tech: "MongoDB, Express.js, React.js, Node.js",
    image: "https://pngimg.com/uploads/cv/cv_PNG30.png",
    github: "https://github.com/aichi7744-ctrl/Build-resume",
    live: "https://build-resume-frontend.onrender.com/",
  },
  {
    title: "Quick Show",
    tech: "MongoDB, Express.js, React.js, Node.js, Clerk",
    image: "https://img.freepik.com/premium-vector/movie-check-logo-design-template_145155-852.jpg?w=1380",
    github: "https://github.com/aichi7744-ctrl/QuickShow",
    live: "https://quick-show-weld-one.vercel.app/",
  },
   {
    title: "CryptVault",
    tech: "MongoDB, Express.js, React.js, Node.js",
    image: "https://www.pngitem.com/pimgs/m/251-2519987_vault-icon-png-hashicorp-vault-logo-transparent-png.png",
    github: "https://github.com/aichi7744-ctrl/cryptovault",
    live: "https://cryptovault-vert.vercel.app/",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-[#0f172a] to-[#020617]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12">Projects</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] rounded-xl overflow-hidden border border-gray-800 h-60 flex flex-col hover:scale-105 transform transition duration-300 ease-in-out"
            >
              {/* Image */}
              <div className="h-28 bg-black flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-16 object-contain"
                />
              </div>

              {/* Content */}
              <div className="p-3 mt-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2">
                    {project.tech}
                  </p>
                </div>

                {/* Links */}
                <div className="flex items-center justify-between mt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs text-gray-300 hover:text-white transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs text-yellow-400 hover:text-yellow-300 transition"
                  >
                    Live
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
