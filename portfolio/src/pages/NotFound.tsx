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
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200"
      role="main"
      aria-labelledby="not-found-title"
      aria-describedby="not-found-description"
    >
      <div className="text-center">
        {/* Título da página */}
        <h1
          id="not-found-title"
          className="text-6xl font-extrabold mb-4 text-customBlue"
        >
          404
        </h1>

        {/* Descrição principal */}
        <p
          id="not-found-description"
          className="text-2xl font-medium mb-6"
        >
          Oops! A página que você está procurando não existe.
        </p>

        {/* Caminho acessado */}
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Parece que você tentou acessar:{" "}
          <span className="font-mono text-red-500">{location.pathname}</span>
        </p>

        {/* Link para voltar à página inicial */}
        <a
          href="/"
          className="inline-flex items-center px-6 py-3 bg-customBlue text-white font-medium text-lg rounded-lg shadow-md hover:bg-customBlue/90 transition duration-300"
          aria-label="Voltar para a página inicial"
        >
          <ArrowLeft className="mr-2 h-5 w-5" aria-hidden="true" />
          Voltar para a página inicial
        </a>
      </div>
    </div>
  );
};

export default NotFound;
