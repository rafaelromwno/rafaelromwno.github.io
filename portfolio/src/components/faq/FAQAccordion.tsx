import React, { useState } from "react";
import { JSX } from "react/jsx-runtime";

interface FAQItemProps {
  question: string;
  answer: string | JSX.Element;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = question.replace(/\s+/g, "-").toLowerCase(); // creating an ID based on the question

  return (
    <article className="w-full max-w-2xl mt-4 px-4">
      <h3 className="flex items-center justify-between gap-8 text-gray-800 dark:text-gray-100 font-semibold">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={id}
          className="text-left flex-1 text-base sm:text-lg md:text-lg"
        >
          {question}
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? `Fechar resposta para: ${question}` : `Abrir resposta para: ${question}`}
          className="shrink-0"
        >
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/c9a951e899ff4e9674b6ed81096fc4b14d739446?placeholderIfAbsent=true"
            className={`w-7 sm:w-6 transition-transform duration-300 ${isOpen ? "rotate-180" : ""} dark:invert`}
            alt={isOpen ? "Ícone para fechar" : "Ícone para abrir"}
          />
        </button>
      </h3>
      {isOpen && (
        <div
          id={id}
          className="mt-2 pl-4 text-sm sm:text-base text-gray-600 dark:text-gray-300"
          role="region"
          aria-labelledby={`${id}-question`}
        >
          {answer}
        </div>
      )}
    </article>
  );
};

export const FAQAccordion = () => {
  return (
    <section       className="w-full max-w-2xl mx-auto my-10 px-4">
      <FAQItem
        question="COMO POSSO FALAR COM VOCÊ?"
        answer={
          <>
            Você pode entrar em contato através do meu{" "}
            <a
              href="mailto:seuemail@exemplo.com"
              className="text-blue-500 underline dark:text-blue-400"
            >
              email profissional
            </a>{" "}
            ou pelo meu{" "}
            <a
              href="https://www.linkedin.com/in/seu-perfil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline dark:text-blue-400"
            >
              LinkedIn
            </a>
            . Geralmente respondo em até 24 horas úteis e estou sempre aberto para conversar sobre novos projetos.
          </>
        }
      />
      <FAQItem
        question="QUAL É O SEU PROCESSO DE TRABALHO?"
        answer="Meu processo de trabalho é colaborativo e transparente. Primeiro, realizamos uma reunião para entender suas necessidades. Em seguida, desenvolvo um plano detalhado com cronograma e entregas esperadas. Durante o desenvolvimento, mantenho comunicação constante e apresento versões para aprovação até a entrega final."
      />
      <FAQItem
        question="VOCÊ TRABALHA COM FREELAS OU APENAS PROJETOS FIXOS?"
        answer="Trabalho com ambos os modelos. Aceito projetos freelance pontuais, bem como contratos de médio e longo prazo. A modalidade de contratação é flexível e podemos discutir qual se adapta melhor às suas necessidades."
      />
      <FAQItem
        question="QUANTO TEMPO LEVA PARA CONCLUIR UM PROJETO?"
        answer="Depende da complexidade. Projetos menores podem levar algumas semanas, enquanto sistemas mais robustos exigem mais tempo. Entre em contato para um orçamento detalhado."
      />
      <FAQItem
        question="VOCÊ TRABALHA SOZINHO OU EM EQUIPE?"
        answer="Atualmente, desenvolvo projetos individuais, mas também posso colaborar em equipes e integrar soluções com outros profissionais."
      />
    </section>
  );
};