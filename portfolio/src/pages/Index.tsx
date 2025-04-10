import { useSectionVisibility } from "@/hooks/useSectionVisibility";
import { useBackToTop } from "@/hooks/useBackToTop";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { TestimonialsSection } from "@/components/testimonials/TestimonialsSection";
import { FAQSection } from "@/components/faq/FAQSection";

const Index = () => {
  const { visibleSections, activeSection } = useSectionVisibility();
  const { showBackToTop } = useBackToTop();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-background overflow-hidden pt-[18px] pb-[9px] px-4 max-md:pr-5">

      <div className="border border-[color:var(--black,#322D2E)] dark:border-gray-700 flex w-full flex-col items-center pt-[18px] pb-8 px-5 border-solid max-md:max-w-full">

        <Navigation activeSection={activeSection} />

        <main className="flex flex-col items-center w-full font-barlow">

          <HeroSection scrollToSection={scrollToSection} />

          <ServicesSection
            visible={visibleSections.services}
            active={activeSection === "services"}
            scrollToSection={scrollToSection}
          />

          <ProjectsSection
            visible={visibleSections.projects}
            active={activeSection === "projects"}
          />

          <AboutSection
            visible={visibleSections.about}
            active={activeSection === "about"}
            scrollToSection={scrollToSection}
          />

          <SkillsSection
            visible={visibleSections.skills}
            active={activeSection === "skills"}
          />

          <TestimonialsSection
            visible={visibleSections.testimonials}
            active={activeSection === "testimonials"}
            scrollToSection={scrollToSection}
          />
          
          <FAQSection
            visible={visibleSections.faq}
            active={activeSection === "faq"}
          />

        </main>

      </div>

      {showBackToTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-12 left-5 z-50 rounded-full p-3 bg-customBlue text-white shadow-lg hover:bg-customBlue/90 transition duration-300 ease-in-out dark:bg-gray-700 dark:hover:bg-gray-600"
          size="icon"
          variant="outline"
          aria-label="Voltar ao topo da página"
        >
          <ArrowUp className="h-6 w-6" aria-hidden="true" />
        </Button>
      )}

      <Footer />
      
    </div>
  );
};

export default Index;