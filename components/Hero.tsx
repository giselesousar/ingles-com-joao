function ReserveButton() {
  return (
    <a
      href="#reserva"
      className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
    >
      Reserve sua vaga
    </a>
  );
}

export function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-16">
      <p className="font-display text-xs uppercase tracking-[0.25em] text-brand-blue">
        Para adultos e adolescentes
      </p>
      <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.05] tracking-tight md:text-5xl">
        Fale inglês <span className="text-brand-red">de verdade</span>, no{" "}
        <span className="text-brand-blue">dia a dia.</span>
      </h1>
      <p className="mt-6 max-w-xl font-display text-sm text-muted-foreground">
        Um curso focado em conversação: situações reais, vocabulário útil e muita prática ao vivo
        com o professor.
      </p>
      <div className="mt-10">
        <ReserveButton />
      </div>
    </section>
  );
}
