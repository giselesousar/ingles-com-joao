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
    accent: "bg-brand-red",
  },
  {
    label: "Valor do curso",
    value: "R$ 160",
    detail: "por mês, pago via Pix",
    accent: "bg-brand-blue",
  },
];

export function Highlights() {
  return (
    <section id="destaques" className="border-t">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-xl border bg-card p-6">
              <span className={`block h-1 w-10 rounded-full ${item.accent}`} />
              <p className="mt-5 font-display text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-2 text-xl font-extrabold tracking-tight text-foreground">
                {item.value}
              </p>
              <p className="mt-1 font-display text-xs text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
