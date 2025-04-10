import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { Button } from "@/components/ui/button";
import { ArrowUp, ChevronDown } from "lucide-react";

interface HeroSectionProps {
    scrollToSection: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
    return (
        <section
            id="home"
            aria-labelledby="hero-title"
            className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative transition-all duration-700 ease-in-out"
        >
            {/* background decorative */}
            <div
                className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 opacity-50 -z-10"
                aria-hidden="true"
            ></div>

            {/* main content */}
            <div className="animate-fade-in flex flex-col items-center">

                {/* title with typewriter effect */}
                <h1
                    id="hero-title"
                    className="text-foreground text-2xl sm:text-4xl lg:text-5xl font-bold max-w-[90%] md:max-w-2xl mt-10 leading-tight text-center"
                >
                    <Typewriter
                        words={["QUE TAL TRANSFORMAR A SUA IDEIA EM REALIDADE?"]}
                        loop={1}
                        typeSpeed={50}
                        deleteSpeed={0}
                        cursor
                        cursorStyle="|"
                        cursorBlinking={true}
                        cursorColor="#3B82F6"
                    />
                </h1>

                {/* description */}
                <p
                    className="text-muted-foreground text-base sm:text-lg font-medium max-w-[90%] md:max-w-lg mt-6 leading-relaxed text-center"
                    aria-live="polite"
                >
                    Vamos fazer acontecer juntos! Estou aqui para dedicar todo o meu esforço ao seu projeto e transformá-lo em realidade 😀
                </p>

                {/* navigation buttons */}
                <div className="flex flex-wrap gap-4 justify-center mt-10">
                    <Button
                        onClick={() => scrollToSection("services")}
                        size="lg"
                        className="bg-customBlue hover:bg-customBlue/90 text-white"
                        aria-label="Ir para a seção de serviços"
                    >
                        Ver Serviços <ArrowUp className="h-4 w-4 rotate-180" aria-hidden="true" />
                    </Button>
                    <Button
                        onClick={() => scrollToSection("projects")}
                        variant="outline"
                        size="lg"
                        className="border-customBlue text-customBlue hover:bg-customBlue/10 dark:border-blue-400 dark:text-blue-400"
                        aria-label="Ir para a seção de portfólio"
                    >
                        Ver Portfólio
                    </Button>
                </div>

                <div
                    className="flex flex-wrap justify-center gap-8 text-sm sm:text-base text-muted-foreground font-semibold mt-10 mx-auto pb-16 sm:pb-10"
                    aria-label="Links para redes sociais e contato"
                >
                    <a
                        href="https://www.instagram.com/rafaelromwno/"
                        className="hover:text-customBlue duration-500 flex items-center gap-2"
                        aria-label="Visite meu perfil no Instagram: @rafaelromwno"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>@rafaelromwno</span>
                    </a>
                    <a
                        href="https://github.com/rafaelromwno"
                        className="hover:text-customBlue duration-500 flex items-center gap-2"
                        aria-label="Visite meu perfil no GitHub"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>github</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/rafael-romano-silva/"
                        className="hover:text-customBlue duration-500 flex items-center gap-2"
                        aria-label="Visite meu perfil no LinkedIn"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>linkedIn</span>
                    </a>
                    <a
                        href="mailto:romanosilvarafael@gmail.com"
                        className="hover:text-customBlue duration-500 flex items-center gap-2"
                        aria-label="Envie-me um e-mail"
                    >
                        <span>email</span>
                    </a>
                </div>

                {/* scroll icon -> services */}
                <div
                    className="absolute bottom-4 sm:bottom-10 animate-bounce cursor-pointer"
                    onClick={() => scrollToSection("services")}
                    role="button"
                    aria-label="Role para a seção de serviços"
                >
                    <ChevronDown size={32} className="text-customBlue" aria-hidden="true" />
                </div>

            </div>
        </section>
    );
};