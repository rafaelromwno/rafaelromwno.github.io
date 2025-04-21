import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div
      className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-500 transform hover:scale-105 hover:shadow-xl animate-fade-in h-full"
      role="article"
      aria-labelledby={`${title}-title`}
      aria-describedby={`${title}-description`}
    >
      {/* icon with gradient */}
      <div
        className="flex items-center justify-center w-[60px] h-[60px] rounded-xl bg-gradient-to-br from-[#0093E9] to-[#80D0C7] text-white transition-transform"
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* title */}
      <h3
        id={`${title}-title`}
        className="text-xl font-semibold mt-5 text-gray-900 dark:text-white"
      >
        {title}
      </h3>

      {/* description */}
      <p
        id={`${title}-description`}
        className="text-sm text-gray-600 dark:text-gray-300 mt-4"
      >
        {description}
      </p>

      {/* hover indicator */}
      <div
        className="w-10 h-1 bg-gradient-to-r from-[#0093E9] to-[#80D0C7] rounded-full mt-5 transition-all duration-300 transform origin-center scale-0 group-hover:scale-100"
        aria-hidden="true"
      ></div>
    </div>
  );
};
