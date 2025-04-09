import { useState, useEffect } from "react";

export const useSectionVisibility = () => {
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>("home");

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setVisibleSections((prev) => ({
          ...prev,
          [entry.target.id]: true,
        }));

        if (entry.intersectionRatio > 0.5) {
          setActiveSection(entry.target.id);
        }
      }
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: "0px",
      threshold: [0.1, 0.5],
    });

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return { visibleSections, activeSection };
};