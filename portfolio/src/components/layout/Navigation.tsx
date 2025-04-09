import React, { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { MobileNavigation } from "./MobileNavigation";
import { DesktopNavigation } from "./DesktopNavigation";

interface NavigationProps {
  activeSection?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection = "home" }) => {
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

  const handleNavClick = (event: React.MouseEvent, id: string) => {
    event.preventDefault(); // Previne comportamento padrão
    scrollToSection(id);
  };

  const getNavLinkClass = (sectionId: string) => {
    return `transition-colors duration-300 hover:text-black dark:hover:text-white ${activeSection === sectionId ? "text-customBlue font-bold" : ""
      }`;
  };

  return (
    <nav aria-label="Navegação principal" className="w-full">
      {isMobile ? (
        <MobileNavigation
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          handleNavClick={handleNavClick}
          getNavLinkClass={getNavLinkClass}
        />
      ) : (
        <DesktopNavigation
          scrollToSection={scrollToSection}
          getNavLinkClass={getNavLinkClass}
        />
      )}
    </nav>
  );
};
