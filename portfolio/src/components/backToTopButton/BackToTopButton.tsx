import React from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const BackToTopButton = ({ showBackToTop, scrollToTop }: { showBackToTop: boolean, scrollToTop: () => void }) => {
  if (!showBackToTop) return null;
  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-12 left-4 z-50 rounded-full p-3 bg-customBlue text-white shadow-lg hover:bg-customBlue/90 transition duration-300 ease-in-out dark:bg-gray-700 dark:hover:bg-gray-600"
      size="icon"
      variant="outline"
      aria-label="Back to top"
    >
      <ArrowUp className="h-6 w-6" />
    </Button>
  );
};

export default BackToTopButton;