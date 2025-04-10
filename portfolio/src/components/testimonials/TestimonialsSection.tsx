import React from "react";
import { TestimonialSection } from "@/components/testimonials/TestimonialSection";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

interface TestimonialsSectionProps {
    visible: boolean;
    active: boolean;
    scrollToSection: (id: string) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ visible, active, scrollToSection }) => {
    return (
        <section
            id="testimonials"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
            aria-labelledby="testimonials-title"
            aria-describedby="testimonials-description"
        >
            {/* section title - testimonials */}
            <h2
                id="testimonials-title"
                className="text-foreground text-4xl font-semibold text-center"
            >
                # depoimentos
            </h2>

            {/* description */}
            <p
                id="testimonials-description"
                className="text-muted-foreground text-[15px] font-medium text-center w-full max-w-md mt-3.5 mx-auto px-4"
            >
                O que meus clientes dizem sobre os projetos que desenvolvemos juntos.
            </p>

            {/* testimonial list */}
            <TestimonialSection />

            {/* call-to-action button -> faq */}
            <div className="mt-10 text-center">
                <Button
                    onClick={() => scrollToSection("faq")}
                    variant="outline"
                    className="border-customBlue text-customBlue hover:bg-customBlue/10 dark:border-blue-400 dark:text-blue-400"
                    aria-label="Ir para a seção de Perguntas Frequentes"
                >
                    Perguntas Frequentes <ArrowUp className="h-4 w-4 rotate-90" aria-hidden="true" />
                </Button>
            </div>
        </section>
    );
};