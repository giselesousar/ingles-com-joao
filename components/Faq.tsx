import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Quem é o professor?",
    answer:
      "As aulas são ministradas por João Henrique Lima, tutor de inglês com nível C2, certificado pela Seafield School of English (Auckland, Nova Zelândia).",
  },
  {
    question: "Qual a duração do curso?",
    answer:
      "O curso tem duração de 5 meses, com aulas ao vivo toda semana. Ao final desse período, você recebe o certificado de conclusão.",
  },
  {
    question: "Para qual faixa etária o curso é indicado?",
    answer:
      "O curso é voltado para pessoas com mais de 16 anos, tanto para quem está começando do zero quanto para quem já tem uma base e quer evoluir.",
  },
  {
    question: "Quantos alunos há por turma?",
    answer:
      "As turmas são pequenas, com 4 alunos. Assim, o professor consegue dar atenção a cada um e há espaço para você praticar e tirar dúvidas durante a aula.",
  },
  {
    question: "Tem contrato?",
    answer: "Não. Este é um curso casual de inglês, sem contrato.",
  },
  {
    question: "Como funcionam as aulas?",
    answer: (
      <>
        As aulas são ao vivo pelo Google Meet, com 1 hora de duração, sempre à noite:
        <ul className="mt-3 grid gap-2">
          <li>
            <span className="font-semibold text-foreground">Iniciantes:</span> terças e quintas,
            em duas turmas: às 19h30 ou às 20h30
          </li>
          <li>
            <span className="font-semibold text-foreground">Intermediários:</span> quartas-feiras,
            das 19h30 às 21h30 (2 aulas seguidas)
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "O que preciso para assistir às aulas?",
    answer:
      "Você só precisa de um microfone, para conseguir participar e praticar a conversação. A câmera não é obrigatória, e você pode assistir tanto pelo celular quanto pelo computador.",
  },
  {
    question: "As aulas ficam gravadas? E se eu faltar?",
    answer:
      "Não. As aulas não são gravadas e não há reposição. Por isso, antes de se matricular, confira se os horários cabem na sua rotina.",
  },
  {
    question: "Como tiro dúvidas e interajo fora das aulas?",
    answer:
      "Fora do horário das aulas, você pode tirar dúvidas e interagir com o professor pelo Google Classroom, que funciona como o canal de comunicação do curso.",
  },
  {
    question: "Quanto custa e como pagar?",
    answer: "O curso custa R$ 160 por mês, pagos via Pix.",
  },
  {
    question: "O material do curso é pago?",
    answer:
      "Não. O material é totalmente gratuito e segue a linha de livros Empower, da Cambridge, uma coleção reconhecida no ensino de inglês.",
  },
  {
    question: "Tem certificado?",
    answer: "Sim! Ao concluir o curso, você recebe um certificado de conclusão.",
  },
];

const faqColumns = [faqs.slice(0, 6), faqs.slice(6)];

export function Faq() {
  return (
    <section id="faq" className="border-t bg-secondary/50">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">Perguntas frequentes</h2>
        <div className="mt-10 grid md:grid-cols-2">
          {faqColumns.map((column, index) => (
            <Accordion
              key={column[0]?.question}
              type="single"
              collapsible
              className={index === 0 ? "md:pr-10" : "md:border-l md:border-border md:pl-10"}
            >
              {column.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="py-5 text-left text-sm font-semibold">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-display text-xs text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
