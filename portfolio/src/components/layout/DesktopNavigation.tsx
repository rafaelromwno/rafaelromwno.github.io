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
    <div className="flex w-full items-center justify-between text-xs text-customBlack dark:text-white font-semibold py-4 px-4">
      <ul className="flex items-center gap-8">
        <li>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className={getNavLinkClass("home")}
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
          >
            PROJETOS
          </a>
        </li>
      </ul>

      <h1 className="text-customBlack dark:text-white text-center text-[15px] font-semibold whitespace-nowrap">
        RAFAEL ROMANO SILVA
      </h1>

      <ul className="flex items-center gap-8">
        <li>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
            className={getNavLinkClass("about")}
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
          >
            FAQ
          </a>
        </li>
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </div>
  );
};