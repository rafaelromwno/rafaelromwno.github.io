
import React from "react";

interface ProjectCardProps {
  image?: string;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  image = "URL_PROJECT_PLACEHOLDER",
  title = "Project Title",
  description = "Project description goes here",
  technologies = ["React", "TypeScript"],
  demoUrl,
  githubUrl,
}) => {
  return (
    <div className="bg-[rgba(217,217,217,1)] dark:bg-gray-800 flex w-[295px] shrink-0 max-w-full h-[476px] mx-auto max-md:mt-6 rounded-lg hover:shadow-lg transition-shadow duration-300 transform hover:scale-105 overflow-hidden flex-col">
      <div className="h-[240px] w-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" loading="lazy" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex flex-col mb-4">
          <h3 className="text-xl font-bold mb-2 dark:text-white">{title}</h3>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full dark:text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 flex-grow">{description}</p>
        <div className="flex gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Live Demo
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
