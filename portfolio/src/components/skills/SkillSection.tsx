import React from "react";

interface SkillItemProps {
  icon: string;
  name: string;
}

const SkillItem: React.FC<SkillItemProps> = ({ icon, name }) => (
  <div
    className="flex items-center gap-3 mt-3"
    role="listitem"
    aria-label={`Habilidade: ${name}`}
  >
    <img
      src={icon}
      className="w-10 h-10 text-current"
      alt={`Ícone da habilidade ${name}`}
      loading="lazy"
    />
    <span className="text-md font-semibold text-customBlack dark:text-gray-200">
      {name.toLowerCase()}
    </span>
  </div>
);

/// define the skills object with categories and their respective skills
const skills = {
  frontend: [
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", name: "html5" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", name: "css3" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", name: "bootstrap" },
    { icon: "https://camo.githubusercontent.com/f383e4b2c5e8c2ca73221c29ef270d55d82eb3beeb79bd6b409dcb6ab64a4b7c/68747470733a2f2f736b696c6c69636f6e732e6465762f69636f6e733f693d7461696c77696e64", name: "tailwindcss" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", name: "javascript" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", name: "typescript" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", name: "react" }
  ],
  backend: [
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg", name: "dotnet" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg", name: "csharp" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", name: "nodejs" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", name: "express" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sequelize/sequelize-original.svg", name: "sequelize" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", name: "firebase" }
  ],
  ferramentas: [
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", name: "figma" },
    { icon: "https://cdn.simpleicons.org/git/F05032", name: "git" },
    { icon: "https://cdn.simpleicons.org/github/181717", name: "github" },
    { icon: "https://cdn.simpleicons.org/postman/FF6C37", name: "postman" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg", name: "visualstudio" },
    { icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", name: "vscode" }
  ]
};

export const SkillSection = () => {
  return (
    <section
      className="w-full max-w-5xl mx-auto py-10 font-barlow flex justify-center items-center"
      aria-labelledby="skills-title"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-[104px] px-4 md:px-0 animate-fade-in"
        role="list"
        aria-label="Categorias de habilidades"
      >
        {Object.entries(skills).map(([category, skillList]) => (
          <div
            key={category}
            className="bg-white dark:bg-gray-800/50 p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            role="listitem"
            aria-labelledby={`${category}-title`}
          >
            <h3
              id={`${category}-title`}
              className="text-xl font-bold text-customBlack dark:text-white mb-4 text-left"
            >
              @ {category}
            </h3>
            <div className="flex flex-col gap-2" role="list">
              {skillList.map((skill) => (
                <SkillItem key={skill.name} {...skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};