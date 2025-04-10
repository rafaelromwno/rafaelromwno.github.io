import React from "react";
import { SkillSection } from "@/components/skills/SkillSection";

interface SkillsSectionProps {
    visible: boolean;
    active: boolean;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ visible, active }) => {
    return (
        <section
            id="skills"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
            aria-labelledby="skills-title"
            aria-describedby="skills-description"
        >
            {/* Título da seção */}
            <h2
                id="skills-title"
                className="text-foreground text-4xl font-semibold text-center"
            >
                # habilidades
            </h2>

            {/* Descrição da seção */}
            <p
                id="skills-description"
                className="text-muted-foreground text-[15px] font-medium text-center w-full max-w-md mt-3.5 mx-auto px-4"
            >
                Esta seção detalha as tecnologias, ferramentas e linguagens que estou estudando e utilizando em meus projetos.
            </p>

            {/* Lista de habilidades */}
            <SkillSection />
        </section>
    );
};