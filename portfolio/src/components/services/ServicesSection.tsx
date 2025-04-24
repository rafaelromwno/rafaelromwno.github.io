import React from "react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Button } from "@/components/ui/button";
import { ArrowUp, Globe, Code, Wrench, HelpCircle } from "lucide-react";

interface ServicesSectionProps {
    visible: boolean;
    active: boolean;
    scrollToSection: (id: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ visible, active, scrollToSection }) => {
    return (
        <section
            id="services"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 px-5 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
            aria-labelledby="services-title"
            aria-describedby="services-description"
        >
            {/* section title */}
            <h2
                id="services-title"
                className="text-foreground text-4xl font-semibold text-center tracking-wide"
            >
                # COMO POSSO CONTRIBUIR PARA O SEU PROJETO?
            </h2>

            {/* description */}
            <p
                id="services-description"
                className="text-muted-foreground text-[15px] font-medium text-center w-full max-w-md mt-[15px] mx-auto"
            >
                Confira abaixo alguns dos serviços que posso oferecer para levar o seu projeto ao próximo nível
            </p>

            {/* services list */}
            <div
                className="w-full max-w-4xl mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
                role="list"
                aria-label="Lista de serviços oferecidos"
            >
                <div role="listitem">
                    <ServiceCard
                        icon={<Globe size={40} className="text-black" />}
                        title="Desenvolvimento de Sites Modernos"
                        description="Criação de sites institucionais, portfólios e landing pages com design responsivo, código otimizado e SEO básico para melhor visibilidade."
                    />
                </div>
                <div role="listitem">
                    <ServiceCard
                        icon={<Code size={40} className="text-black" />}
                        title="Aplicações Web Personalizadas"
                        description="Desenvolvimento de sistemas e plataformas sob medida, incluindo dashboards, integrações com APIs e otimização de performance."
                    />
                </div>
                <div role="listitem">
                    <ServiceCard
                        icon={<Wrench size={40} className="text-black" />}
                        title="Manutenção e Otimização de Código"
                        description="Melhoria de projetos já existentes, correção de bugs, refatoração de código e implementação de novas funcionalidades."
                    />
                </div>
                <div role="listitem">
                    <ServiceCard
                        icon={<HelpCircle size={40} className="text-black" />}
                        title="Consultoria e Suporte Técnico"
                        description="Acompanhamento e suporte técnico para projetos digitais, ajudando na escolha de tecnologias e melhorias estratégicas."
                    />
                </div>
            </div>

            {/* call-to-action button -> to projects */}
            <div className="mt-16 text-center">
                <Button
                    onClick={() => scrollToSection("projects")}
                    className="bg-customBlue hover:bg-customBlue/90 text-white animate-pulse"
                    size="lg"
                    aria-label="Ver meus projetos"
                >
                    Ver meus projetos <ArrowUp className="h-4 w-4 rotate-90" aria-hidden="true" />
                </Button>
            </div>
        </section>
    );
};