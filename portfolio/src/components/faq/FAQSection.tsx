import React from "react";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { Send } from "lucide-react";

interface FAQSectionProps {
    visible: boolean;
    active: boolean;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ visible, active }) => {
    return (
        <section
            id="faq"
            className={`min-h-screen flex flex-col justify-center items-center w-full py-20 transition-all duration-700 ease-in-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                } ${active ? "scale-100" : "scale-98"}`}
        >
            <h2 className="text-foreground text-4xl font-semibold text-center">
                # perguntas frequentes
            </h2>
            <FAQAccordion />

            {/* Final CTA */}
            <div className="mt-16 text-center">
                <p className="text-muted-foreground mb-6">Tem um projeto em mente? Vamos conversar!</p>
                <a
                    href="mailto:seuemail@exemplo.com" // Substitua pelo seu e-mail ou URL
                    className="inline-flex items-center justify-center bg-customBlue hover:bg-customBlue/90 text-white group text-md font-medium px-6 py-3 rounded-lg transition"
                >
                    Entre em contato
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
            </div>
        </section>
    );
};