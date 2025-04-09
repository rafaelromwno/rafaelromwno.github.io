import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold mb-4 text-customBlue">404</h1>
        <p className="text-2xl font-medium mb-6">
          Oops! A página que você está procurando não existe.
        </p>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Parece que você tentou acessar:{" "}
          <span className="font-mono text-red-500">{location.pathname}</span>
        </p>
        <a
          href="/"
          className="inline-flex items-center px-6 py-3 bg-customBlue text-white font-medium text-lg rounded-lg shadow-md hover:bg-customBlue/90 transition duration-300"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Voltar para a página inicial
        </a>
      </div>
    </div>
  );
};

export default NotFound;
