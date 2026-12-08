import { ReservaForm } from "@/components/ReservaForm";

export function ReserveSection() {
  return (
    <section id="reserva" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="text-xl font-extrabold tracking-tight md:text-2xl">
        Dê o primeiro passo para falar inglês
      </h2>
      <div className="mt-10">
        <ReservaForm />
      </div>
    </section>
  );
}
