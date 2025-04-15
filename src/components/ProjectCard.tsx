import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  description: string;
  icon: React.ReactNode;
  url?: string;
  githubUrl?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ name, description, icon, url, githubUrl }) => {
  return (
    <div className="group relative glass-effect p-5 md:p-6 rounded-xl card-hover tech-border hover-trigger card-3d-effect elegant-shadow">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity"></div>
      <div className="relative">
        <div className="flex items-center gap-3 md:gap-4 mb-4">
          <div className="p-2.5 md:p-3 bg-gradient-to-br from-blue-500/50 to-purple-500/50 rounded-lg text-white group-hover:scale-110 transition-transform animate-pulse shadow-lg shadow-blue-500/20">
            {icon}
          </div>
          <h3 className="text-lg md:text-xl font-semibold">
            <span className="tech-text" data-text={name}>
              <span className="text-white group-hover:text-gradient transition-colors">{name}</span>
            </span>
          </h3>
        </div>
        <p className="text-white text-sm md:text-base mb-4 group-hover:text-blue-100 transition-colors">{description}</p>
        <div className="flex items-center gap-2 text-sm md:text-base">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors group-hover:translate-x-1 glow-effect shine-on-hover"
            >
              Learn More <ExternalLink size={16} className="animate-pulse" />
            </a>
          )}
        </div>
      </div>
      <div className="hover-target absolute inset-0 flex items-center justify-center bg-black/90 rounded-xl opacity-0 transition-opacity backdrop-blur-sm">
        <div className="text-center p-4">
          <p className="text-blue-300 text-base md:text-lg mb-4 font-medium animate-cyber-glow">View Project Details</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            {url && (
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cyber-button py-2 px-4 text-sm w-full sm:w-auto shine-on-hover"
              >
                <ExternalLink size={16} className="mr-2" />
                Live Demo
              </a>
            )}
            {githubUrl && (
              <a 
                href={githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="cyber-button py-2 px-4 text-sm w-full sm:w-auto shine-on-hover"
              >
                <Github size={16} className="mr-2" />
                Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;