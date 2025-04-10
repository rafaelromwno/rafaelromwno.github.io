import React from "react";
import { NavigationFooter } from "./NavigationFooter";


export const Footer = () => {
  return (
    <footer
      className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-xs sm:text-sm md:text-base text-customBlack dark:text-white font-semibold text-center flex-wrap justify-between mt-3 max-md:max-w-full transition-all duration-300 ease-in-out hover:opacity-90"
      aria-label="Rodapé do site"
    >
      {/* Nome e direitos autorais */}
      <div
        className="transition-transform whitespace-nowrap duration-300 text-center"
        aria-label="Direitos autorais"
      >
        RAFAEL ROMANO SILVA © 2025
      </div>

      {/* Links de navegação adicionais */}
      <NavigationFooter />

    </footer>
  );
};
