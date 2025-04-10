import React, { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface NavigationProps {
  activeSection?: string;
}

export const NavigationFooter: React.FC<NavigationProps> = ({ activeSection = "home" }) => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false); // Fecha o menu primeiro
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 300); // Aguarda o fechamento do menu
  };

  const getNavLinkClass = (sectionId: string) => {
    return `transition-colors duration-300 hover:text-black dark:hover:text-white }`;
  };

  return(
    <nav aria-label="Links do rodapé">
        <ul className="flex gap-4">
          <li>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("home");
              }}
              className={getNavLinkClass("home")}
              aria-label="Voltar ao início"
            >
              Início
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
              className={getNavLinkClass("about")}
              aria-label="Ir para a seção Sobre Mim"
            >
              Sobre Mim
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className={getNavLinkClass("contact")}
              aria-label="Ir para a seção Contato"
            >
              Contato
            </a>
          </li>
        </ul>
      </nav>
  )

}

 
  