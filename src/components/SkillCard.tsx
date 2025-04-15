import React from 'react';

interface SkillCardProps {
  name: string;
  icon: React.ReactNode;
}

const SkillCard: React.FC<SkillCardProps> = ({ name, icon }) => {
  return (
    <div className="group glass-effect p-4 md:p-6 rounded-xl text-center card-hover tech-border hover-trigger card-3d-effect elegant-shadow">
      <div className="inline-flex p-3 md:p-4 bg-gradient-to-br from-blue-500/50 to-purple-500/50 rounded-lg text-white mb-3 md:mb-4 group-hover:scale-110 transition-transform animate-pulse shadow-lg shadow-blue-500/20">
        {icon}
      </div>
      <h3 className="text-base md:text-lg font-semibold">
        <span className="tech-text" data-text={name}>
          <span className="text-white group-hover:text-gradient transition-colors">{name}</span>
        </span>
      </h3>
      <div className="hover-target absolute inset-0 flex items-center justify-center bg-black/90 rounded-xl opacity-0 transition-opacity backdrop-blur-sm">
        <div className="text-center p-4">
          <div className="text-blue-300 text-base md:text-lg mb-3 font-medium">{name}</div>
          <div className="h-1 w-16 md:w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-3"></div>
          <p className="text-white text-xs md:text-sm shine-on-hover">Click to learn more about my expertise in {name}</p>
        </div>
      </div>
    </div>
  );
}

export default SkillCard;