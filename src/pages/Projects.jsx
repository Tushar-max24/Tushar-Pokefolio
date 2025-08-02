import React, { useState } from "react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "🍽️ Restaurant Recommendation System",
    tech: "HTML, CSS, JavaScript",
    description: "Suggests restaurants based on user preferences.",
    year: "2023",
    image: "/assets/pikachu-card.png",
    github: "https://github.com/your-username/restaurant-recommendation-system",
  },
  {
    title: "🦽 Wheelchair Fall Detection System",
    tech: "IoT, SMS Alerts",
    description: "Detects wheelchair falls and sends SMS alerts.",
    year: "2024",
    image: "/assets/snorlax-card.png",
    github: "https://github.com/your-username/wheelchair-fall-detection-system",
  },
  {
    title: "🏫 Smart Campus Cleanliness System",
    tech: "Flutter, Firebase, ML",
    description: "Manages campus cleanliness with QR scanning & reports.",
    year: "2025",
    image: "/assets/bulbasaur-card.png",
    github: "https://github.com/Tushar-max24/sccms_app",
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="min-h-screen bg-darkbg text-white py-16 px-6 relative">
      <h2 className="text-4xl font-bold text-pokeyellow text-center mb-12">
        🛠️ My PokéProjects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            onClick={() => setSelectedProject(project)}
            className="relative bg-white text-darkbg rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            {/* GitHub icon */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()} // prevent modal trigger
              className="absolute top-4 right-4 text-darkbg hover:text-pokeyellow transition"
            >
              <FaGithub size={22} />
            </a>

            <img
              src={project.image}
              alt={project.title}
              className="rounded-md mb-4 w-full h-52 object-contain bg-white p-2"
            />
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="text-sm text-gray-700 mb-2">{project.tech}</p>
            <p className="text-base mb-2">{project.description}</p>
            <p className="text-xs text-gray-500 mt-2">Year: {project.year}</p>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-900 text-darkbg dark:text-white p-6 rounded-lg max-w-md w-full relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-2 right-2 text-red-600 font-bold text-lg hover:scale-110"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-2">{selectedProject.title}</h2>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-48 object-contain rounded mt-2 mb-4"
            />
            <p className="mb-2">
              <strong>Tech:</strong> {selectedProject.tech}
            </p>
            <p className="mb-2">{selectedProject.description}</p>
            <p className="text-sm text-gray-500">Year: {selectedProject.year}</p>

            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 bg-pokeyellow text-darkbg px-4 py-2 rounded hover:scale-105 transition"
            >
              View on GitHub
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
