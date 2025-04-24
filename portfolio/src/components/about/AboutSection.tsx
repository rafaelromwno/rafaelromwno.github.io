import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp, Download } from "lucide-react";

interface AboutSectionProps {
    visible: boolean;
    active: boolean;
    scrollToSection: (id: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ visible, active, scrollToSection }) => {
    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 px-5 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
        >
            {/* section title - about */}
            <h2
                id="about-title"
                className="text-foreground text-4xl font-semibold text-center tracking-wide"
            >
                # SOBRE MIM
            </h2>

            {/* blockquote */}
            <blockquote
                className="p-6 my-10 border-l-8 border-customBlack dark:border-gray-500 bg-gray-100 dark:bg-gray-800 max-w-3xl text-center shadow-md rounded-lg animate-fade-in"
                aria-label="Citação inspiradora"
            >
                <p className="text-xl italic font-medium leading-relaxed text-gray-900 dark:text-white">
                    "Mantenha a calma e continue aprendendo. O conhecimento é a chave para o sucesso."
                </p>
            </blockquote>

            {/* main content */}
            <div
                className="w-full max-w-3xl flex flex-col md:flex-row items-center md:items-start mt-10 gap-10 animate-fade-in"
                role="region"
                aria-labelledby="about-content-title"
            >

                {/* presentation text */}
                <div className="md:w-3/5 text-foreground text-lg font-medium leading-relaxed">
                    <h3 id="about-content-title" className="sr-only">
                        Sobre mim - Conteúdo principal
                    </h3>
                    <p>
                        <strong>Nascido em 2006 em Matão, São Paulo.</strong>
                    </p>
                    <p className="mt-4">
                        Acredito que o desenvolvimento de software pode ser mais inovador, acessível e simples.
                    </p>
                    <p className="mt-4">
                        Com a missão de criar soluções digitais funcionais e elegantes, busco explorar novas abordagens através da
                        experimentação, sempre priorizando a simplicidade e a eficiência.
                    </p>
                </div>

                {/* image */}
                <div className="md:w-2/5 flex justify-center">
                    <div
                        className="bg-black dark:bg-gray-700 rounded-full p-2 shadow-lg"
                        role="img"
                        aria-label="Retrato de Rafael"
                    >
                        <img
                            src="https://cdn.builder.io/api/v1/image/assets/TEMP/c160612932661c267e0c72707908bc5822a11b9a?placeholderIfAbsent=true"
                            className="w-40 h-40 object-cover rounded-full"
                            alt="Retrato de Rafael"
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>

            {/* call-to-action button -> to section skills */}
            <div className="mt-14 flex flex-wrap justify-center gap-4 items-center">
                <Button
                    onClick={() => scrollToSection("skills")}
                    size="lg"
                    className="bg-customBlue hover:bg-customBlue/90 text-white px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base"
                    aria-label="Ir para a seção de habilidades"
                >
                    Ver minhas habilidades <ArrowUp className="h-4 w-4 rotate-90" />
                </Button>
                <Button
                    variant="outline"
                    size="lg"
                    className="border-customBlue text-customBlue hover:bg-customBlue/10 dark:border-blue-400 dark:text-blue-400 px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base"
                    aria-label="Baixar currículo"
                >
                    <Download className="mr-2 h-4 w-4" /> Download CV
                </Button>
            </div>
        </section>
    );
};