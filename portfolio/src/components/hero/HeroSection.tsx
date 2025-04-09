import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { Button } from "@/components/ui/button";
import { ArrowUp, ChevronDown } from "lucide-react";

interface HeroSectionProps {
    scrollToSection: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative transition-all duration-700 ease-in-out">
            <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 opacity-50 -z-10"></div>
            <div className="animate-fade-in flex flex-col items-center">
                <h1 className="text-foreground text-2xl sm:text-4xl lg:text-5xl font-bold max-w-[90%] md:max-w-2xl mt-10 leading-tight text-center">
                    <Typewriter
                        words={[
                            'QUE TAL TRANSFORMAR A SUA <span style="color: #0039a6;">IDEIA</span> EM <span style="color: #0039a6;">REALIDADE</span>?',
                        ]}
                        loop={1}
                        typeSpeed={50}
                        deleteSpeed={0}
                        cursor
                        cursorStyle="|"
                        cursorBlinking={true}
                    />
                </h1>
                <p className="text-muted-foreground text-base sm:text-lg font-medium max-w-[90%] md:max-w-lg mt-6 leading-relaxed text-center">
                    Vamos fazer acontecer juntos! Estou aqui para dedicar todo o meu esforço ao seu projeto e transformá-lo em realidade 😀
                </p>
                <div className="flex flex-wrap gap-4 justify-center mt-10">
                    <Button
                        onClick={() => scrollToSection("services")}
                        size="lg"
                        className="bg-customBlue hover:bg-customBlue/90 text-white"
                    >
                        Ver Serviços <ArrowUp className="h-4 w-4 rotate-180" />
                    </Button>
                    <Button
                        onClick={() => scrollToSection("projects")}
                        variant="outline"
                        size="lg"
                        className="border-customBlue text-customBlue hover:bg-customBlue/10 dark:border-blue-400 dark:text-blue-400"
                    >
                        Ver Portfólio
                    </Button>
                </div>
                <div className="absolute bottom-10 animate-bounce cursor-pointer" onClick={() => scrollToSection("services")}>
                    <ChevronDown size={32} className="text-customBlue" />
                </div>
            </div>
        </section>
    );
};