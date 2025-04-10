import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

interface TestimonialProps {
  content: string;
  author: string;
  role: string;
  rating?: number;
  company?: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ content, author, role, rating = 5, company }) => {
  return (
    <Card
      className="shadow-lg hover:shadow-xl transition-all duration-500 h-full overflow-hidden transform hover:-translate-y-2"
      role="article"
      aria-labelledby={`${author}-testimonial-title`}
      aria-describedby={`${author}-testimonial-content`}
    >
      <CardContent className="p-6 flex flex-col h-full">

        {/* star rating */}
        <div className="mb-4 flex items-center gap-1" aria-label={`Avaliação: ${rating} de 5 estrelas`}>
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
          ))}
        </div>

        {/* testimonial content */}
        <div className="relative mb-6 flex-grow">

          <Quote
            className="absolute text-gray-200 dark:text-gray-700 h-6 w-6 -top-1 -left-4 transform -scale-x-100"
            aria-hidden="true"
          />

          <p
            id={`${author}-testimonial-content`}
            className="text-gray-700 dark:text-gray-300 relative z-10 ml-2 text-md italic"
          >
            "{content}"
          </p>

        </div>

        {/* author information */}
        <div
          className="pt-2 border-t border-gray-100 dark:border-gray-700"
          aria-labelledby={`${author}-testimonial-title`}
        >

          <p
            id={`${author}-testimonial-title`}
            className="font-semibold text-gray-800 dark:text-white"
          >
            {author}
          </p>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {role} {company && `@ ${company}`}
          </p>
          
        </div>

      </CardContent>
    </Card>
  );
};

export const TestimonialSection: React.FC = () => {
  const testimonials = [
    {
      content: "Rafael foi excepcional! Entregou nosso projeto no prazo e com uma qualidade impressionante. A atenção aos detalhes fez toda a diferença.",
      author: "Maria Silva",
      role: "CEO",
      company: "TechStart",
      rating: 5,
    },
    {
      content: "Trabalhar com o Rafael foi uma experiência incrível. Ele transformou nossas ideias em uma solução digital perfeita e intuitiva. Recomendo fortemente!",
      author: "João Santos",
      role: "Diretor de Marketing",
      company: "InnovateX",
      rating: 5,
    },
    {
      content: "Excelente profissional! Conseguiu compreender perfeitamente nossas necessidades e entregar além das expectativas. Certamente trabalharemos juntos novamente.",
      author: "Ana Oliveira",
      role: "Fundadora",
      company: "CreativeMinds",
      rating: 4,
    },
  ];

  return (
    <section
      className="w-full py-20 animate-fade-in"
      aria-labelledby="testimonial-section-title"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-0">
                <div           className="grid grid-cols-1 md:grid-cols-3 gap-6"        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
              role="listitem"
            >
              <Testimonial {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
