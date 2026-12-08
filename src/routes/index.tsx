import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { ReservaForm } from "@/components/ReservaForm";
import logo from "@/assets/logo.png.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inglês com João — Conversação e inglês do dia a dia" },
      {
        name: "description",
        content:
          "Curso de 5 meses com 2 aulas ao vivo por semana, à noite. Para maiores de 16 anos. R$ 160 por mês.",
      },
      { property: "og:title", content: "Inglês com João" },
      {
        property: "og:description",
        content: "Conversação e inglês do dia a dia, ao vivo, 2x por semana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Quem é o professor?",
    a: "As aulas são ministradas por João Henrique Lima, tutor de inglês com nível C2, certificado pela Seafield School of English (Auckland, Nova Zelândia).",
  },
  {
    q: "Qual a duração do curso?",
    a: "O curso tem duração de 5 meses, com aulas ao vivo toda semana. Ao final desse período, você recebe o certificado de conclusão.",
  },
  {
    q: "Para qual faixa etária o curso é indicado?",
    a: "O curso é voltado para pessoas com mais de 16 anos, tanto para quem está começando do zero quanto para quem já tem uma base e quer evoluir.",
  },
  {
    q: "Quantos alunos há por turma?",
    a: "As turmas são pequenas, com 4 alunos. Assim, o professor consegue dar atenção a cada um e há espaço para você praticar e tirar dúvidas durante a aula.",
  },
  {
    q: "Tem contrato?",
    a: "Não. Este é um curso casual de inglês, sem contrato.",
  },
  {
    q: "Como funcionam as aulas?",
    a: (
      <>
        As aulas são ao vivo pelo Google Meet, com 1 hora de duração, sempre à noite:
        <ul className="mt-3 grid gap-2">
          <li>
            <span className="font-semibold text-foreground">Iniciantes:</span> terças e
            quintas, em duas turmas: às 19h30 ou às 20h30
          </li>
          <li>
            <span className="font-semibold text-foreground">Intermediários:</span>{" "}
            quartas-feiras, das 19h30 às 21h30 (2 aulas seguidas)
          </li>
        </ul>
      </>
    ),
  },
  {
    q: "O que preciso para assistir às aulas?",
    a: "Você só precisa de um microfone, para conseguir participar e praticar a conversação. A câmera não é obrigatória, e você pode assistir tanto pelo celular quanto pelo computador.",
  },
  {
    q: "As aulas ficam gravadas? E se eu faltar?",
    a: "Não. As aulas não são gravadas e não há reposição. Por isso, antes de se matricular, confira se os horários cabem na sua rotina.",
  },
  {
    q: "Como tiro dúvidas e interajo fora das aulas?",
    a: "Fora do horário das aulas, você pode tirar dúvidas e interagir com o professor pelo Google Classroom, que funciona como o canal de comunicação do curso.",
  },
  {
    q: "Quanto custa e como pagar?",
    a: "O curso custa R$ 160 por mês, pagos via Pix.",
  },
  {
    q: "O material do curso é pago?",
    a: "Não. O material é totalmente gratuito e segue a linha de livros Empower, da Cambridge, uma coleção reconhecida no ensino de inglês.",
  },
  {
    q: "Tem certificado?",
    a: "Sim! Ao concluir o curso, você recebe um certificado de conclusão.",
  },
];

const faqColumns = [faqs.slice(0, 6), faqs.slice(6)];

const highlights = [
  {
    label: "Duração",
    value: "5 meses",
    detail: "de curso, com aulas toda semana",
    accent: "bg-brand-red",
  },
  {
    label: "Aulas ao vivo",
    value: "2x",
    detail: "por semana, com o professor",
    accent: "bg-brand-blue",
  },
  {
    label: "Turmas pequenas",
    value: "4 alunos",
    detail: "por turma",
    accent: "bg-brand-blue",
  },
  {
    label: "Valor do curso",
    value: "R$ 160",
    detail: "por mês, pago via Pix",
    accent: "bg-brand-red",
  },
];

function ReserveButton() {
  return (
    <a
      href="#reserva"
      className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
    >
      Reserve sua vaga
    </a>
  );
}

function Index() {
  return (
    <main className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <img src={logo.url} alt="Inglês com João" className="h-12 w-auto" />
        <a href="#faq" className="text-sm font-semibold text-muted-foreground hover:text-foreground">
          Dúvidas
        </a>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-28">
        <p className="font-display text-sm uppercase tracking-[0.25em] text-brand-blue">
          Para adultos e adolescentes
        </p>
        <h1 className="mt-5 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          Fale inglês <span className="text-brand-red">de verdade</span>, no{" "}
          <span className="text-brand-blue">dia a dia.</span>
        </h1>
        <p className="mt-6 max-w-xl font-display text-lg text-muted-foreground">
          Um curso focado em conversação: situações reais, vocabulário útil e muita prática ao
          vivo com o professor.
        </p>
        <div className="mt-10">
          <ReserveButton />
        </div>
      </section>

      <section id="destaques" className="border-t">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => {
              const filled = i % 2 === 0;
              const red = h.accent === "bg-brand-red";
              const box = filled
                ? red
                  ? "bg-brand-red border-brand-red text-primary-foreground"
                  : "bg-brand-blue border-brand-blue text-primary-foreground"
                : red
                  ? "bg-card border-brand-red text-foreground"
                  : "bg-card border-brand-blue text-foreground";
              const valueTone = filled ? "" : red ? "text-brand-red" : "text-brand-blue";
              return (
                <div key={h.label} className={`relative rounded-2xl border-2 p-6 ${box}`}>
                  <p className={`font-display text-xs uppercase tracking-[0.18em] ${filled ? "opacity-85" : "text-muted-foreground"}`}>
                    {h.label}
                  </p>
                  <p className={`mt-2 text-3xl font-extrabold tracking-tight ${valueTone}`}>
                    {h.value}
                  </p>
                  <p className={`mt-1 font-display text-sm ${filled ? "opacity-90" : "text-muted-foreground"}`}>
                    {h.detail}
                  </p>
                  <span
                    aria-hidden
                    className={`absolute -bottom-[11px] left-8 h-5 w-5 rotate-45 border-b-2 border-r-2 ${box}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t bg-secondary/50">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Perguntas frequentes
          </h2>
          <div className="mt-10 grid md:grid-cols-2">
            {faqColumns.map((column, i) => (
              <Accordion
                key={i}
                type="single"
                collapsible
                className={
                  i === 0
                    ? "md:pr-10"
                    : "md:border-l md:border-border md:pl-10"
                }
              >
                {column.map((f) => (
                  <AccordionItem key={f.q} value={f.q}>
                    <AccordionTrigger className="py-5 text-left text-lg font-semibold">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="font-display text-base text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ))}
          </div>
        </div>
      </section>

      <section id="reserva" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center text-3xl font-extrabold tracking-tight md:text-4xl">
          Dê o primeiro passo para falar inglês
        </h2>
        <div className="mt-12 grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <ReservaForm />
          </div>
          <div className="border-t pt-8 text-center md:border-l md:border-t-0 md:pl-16 md:pt-0 md:text-left">
            <p className="font-display text-base text-muted-foreground">
              Ficou com alguma dúvida antes de se inscrever? Escreva para o João.
            </p>
            <a
              href="mailto:seuemail@exemplo.com"
              className="mt-4 inline-flex items-center gap-2 text-lg font-semibold text-foreground transition hover:text-primary"
            >
              <Mail className="h-5 w-5 text-brand-red" />
              seuemail@exemplo.com
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t py-8 text-center font-display text-sm text-muted-foreground">
        © Inglês com João · Aulas online
      </footer>
    </main>
  );
}
