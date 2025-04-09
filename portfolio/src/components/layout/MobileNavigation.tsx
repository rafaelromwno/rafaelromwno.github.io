import React from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface MobileNavigationProps {
    isMenuOpen: boolean;
    setIsMenuOpen: (open: boolean) => void;
    handleNavClick: (event: React.MouseEvent, id: string) => void;
    getNavLinkClass: (sectionId: string) => string;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
    isMenuOpen,
    setIsMenuOpen,
    handleNavClick,
    getNavLinkClass,
}) => {
    return (
        <div className="flex w-full items-center justify-between text-xs text-customBlack dark:text-white font-semibold py-4 px-4">
            <h1 className="text-customBlack dark:text-white text-center text-[15px] font-semibold whitespace-nowrap">
                RAFAEL ROMANO SILVA
            </h1>

            <div className="flex items-center gap-4">
                <ThemeToggle />
                <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                    <SheetTrigger asChild>
                        <button className="p-2 hover:bg-accent rounded-md transition-colors" aria-label="Abrir menu">
                            <Menu size={24} />
                        </button>
                    </SheetTrigger>
                    <SheetContent side="right" className="pt-10">
                        <ul className="flex flex-col space-y-6 text-base">
                            <li>
                                <a
                                    href="#home"
                                    onClick={(e) => handleNavClick(e, "home")}
                                    className={getNavLinkClass("home")}
                                >
                                    INÍCIO
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#services"
                                    onClick={(e) => handleNavClick(e, "services")}
                                    className={getNavLinkClass("services")}
                                >
                                    SERVIÇOS
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#projects"
                                    onClick={(e) => handleNavClick(e, "projects")}
                                    className={getNavLinkClass("projects")}
                                >
                                    PROJETOS
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#about"
                                    onClick={(e) => handleNavClick(e, "about")}
                                    className={getNavLinkClass("about")}
                                >
                                    SOBRE MIM
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#skills"
                                    onClick={(e) => handleNavClick(e, "skills")}
                                    className={getNavLinkClass("skills")}
                                >
                                    HABILIDADES
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#faq"
                                    onClick={(e) => handleNavClick(e, "faq")}
                                    className={getNavLinkClass("faq")}
                                >
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </SheetContent>
                </Sheet>
            </div>
        </div>
    );
};