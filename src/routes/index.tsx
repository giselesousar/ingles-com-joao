import { createFileRoute } from "@tanstack/react-router";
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
          "Curso de 5 meses com 2 aulas ao vivo por semana, à noite. Para adultos e adolescentes. R$ 160.",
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

const faqs = [
  {
    q: "Quem é o professor?",
    a: "João Henrique Lima, tutor de inglês nível C2, certificado pela Seafield School of English, da Nova Zelândia.",
  },
  { q: "Quanto custa?", a: "O curso custa R$ 160." },
  {
    q: "Como funcionam as aulas?",
    a: "São 2 aulas ao vivo por semana. Iniciantes: terça e quinta. Intermediários: quarta-feira, com 2 aulas seguidas.",
  },
  { q: "Qual o horário das aulas?", a: "À noite, a partir das 19h." },
  { q: "Tem certificado?", a: "Sim! Você recebe certificado ao concluir o curso." },
  {
    q: "Tem contrato?",
    a: "Não. Este é um curso casual de inglês, não possui contrato.",
  },
];

const facts = [
  { n: "5", l: "meses de curso" },
  { n: "2x", l: "aulas ao vivo por semana" },
  { n: "19h", l: "aulas à noite" },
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

        <dl className="mt-20 grid gap-8 border-t pt-10 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.l}>
              <dt className="text-4xl font-extrabold text-foreground">{f.n}</dt>
              <dd className="mt-1 font-display text-muted-foreground">{f.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="faq" className="border-t bg-secondary/50">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Perguntas frequentes</h2>
          <Accordion type="single" collapsible className="mt-10">
            {faqs.map((f) => (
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
        </div>
      </section>

      <section id="reserva" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Pronto para começar a falar?
        </h2>
        <p className="mt-4 font-display text-lg text-muted-foreground">
          5 meses · 2 aulas ao vivo por semana · R$ 160 · com certificado
        </p>
        <p className="mt-3 font-display text-sm text-muted-foreground">
          Este é um curso casual de inglês, não possui contrato.
        </p>
        <div className="mt-10">
          <ReservaForm />
        </div>
      </section>

      <footer className="border-t py-8 text-center font-display text-sm text-muted-foreground">
        © Inglês com João · Aulas online
      </footer>
    </main>
  );
}
