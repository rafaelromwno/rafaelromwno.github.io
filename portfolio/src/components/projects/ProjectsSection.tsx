import React from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ProjectsSectionProps {
    visible: boolean;
    active: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ visible, active }) => {
    return (
        <section
            id="projects"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
        >
            <h2 className="text-foreground text-4xl font-semibold text-center">
                # projetos em destaque
            </h2>
            <p className="text-muted-foreground text-[15px] font-medium text-center w-full max-w-md mt-[15px] mx-auto px-4">
                Aqui estão alguns dos projetos nos quais trabalhei, utilizando
                tecnologias modernas para criar soluções eficientes e inovadoras.
            </p>

            <div className="w-full max-w-5xl mt-10 mx-auto px-4">
                <div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
                        <ProjectCard
                            title="Project 1"
                            description="A modern web application built with React and TypeScript"
                            technologies={["React", "TypeScript", "TailwindCSS"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
                        <ProjectCard
                            title="Project 2"
                            description="An innovative solution for modern web development"
                            technologies={["Next.js", "Node.js", "MongoDB"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
                        <ProjectCard
                            title="Project 3"
                            description="A full-stack application with real-time features"
                            technologies={["React", "Firebase", "TailwindCSS"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: "400ms" }}>
                        <ProjectCard
                            title="Project 4"
                            description="An e-commerce solution with modern architecture"
                            technologies={["Next.js", "Stripe", "PostgreSQL"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: "400ms" }}>
                        <ProjectCard
                            title="Project 5"
                            description="An e-commerce solution with modern architecture"
                            technologies={["Next.js", "Stripe", "PostgreSQL"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                    <div className="animate-fade-in" style={{ animationDelay: "400ms" }}>
                        <ProjectCard
                            title="Project 6"
                            description="An e-commerce solution with modern architecture"
                            technologies={["Next.js", "Stripe", "PostgreSQL"]}
                            demoUrl="#"
                            githubUrl="#"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};