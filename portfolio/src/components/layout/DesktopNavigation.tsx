import React from "react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface DesktopNavigationProps {
  scrollToSection: (id: string) => void;
  getNavLinkClass: (sectionId: string) => string;
}

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  scrollToSection,
  getNavLinkClass,
}) => {
  return (
    <nav
      className="flex w-full items-center justify-between text-xs text-customBlack dark:text-white font-semibold py-4 px-4"
      aria-label="Navegação principal"
    >
      {/* Links de navegação à esquerda */}
      <ul className="flex items-center gap-8">
        <li>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className={getNavLinkClass("home")}
            aria-label="Ir para a seção Início"
          >
            INÍCIO
          </a>
        </li>
        <li>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services");
            }}
            className={getNavLinkClass("services")}
            aria-label="Ir para a seção Serviços"
          >
            SERVIÇOS
          </a>
        </li>
        <li>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className={getNavLinkClass("projects")}
            aria-label="Ir para a seção Projetos"
          >
            PROJETOS
          </a>
        </li>
      </ul>

      {/* Nome do site */}
      <h1
        className="text-customBlack dark:text-white text-center text-[15px] font-semibold whitespace-nowrap"
        aria-label="Nome do site: Rafael Romano Silva"
      >
        RAFAEL ROMANO SILVA
      </h1>

      {/* Links de navegação à direita */}
      <ul className="flex items-center gap-8">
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
            SOBRE MIM
          </a>
        </li>
        <li>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("skills");
            }}
            className={getNavLinkClass("skills")}
            aria-label="Ir para a seção Habilidades"
          >
            HABILIDADES
          </a>
        </li>
        <li>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("faq");
            }}
            className={getNavLinkClass("faq")}
            aria-label="Ir para a seção FAQ"
          >
            FAQ
          </a>
        </li>
        <li>
          <ThemeToggle aria-label="Alternar tema claro/escuro" />
        </li>
      </ul>
    </nav>
  );
};