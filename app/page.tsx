import { Faq } from "@/components/Faq";
import { Feedbacks } from "@/components/Feedbacks";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { ReserveSection } from "@/components/ReserveSection";
import logo from "./logo.svg";

export default function HomePage() {
  const logoSrc = typeof logo === "string" ? logo : logo.src;

  return (
    <main id="topo" className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a href="#topo">
          <img src={logoSrc} alt="Inglês com João" className="h-20 w-auto" />
        </a>
        <nav className="flex items-center gap-4">
          <a href="#faq" className="text-xs font-semibold text-muted-foreground hover:text-foreground">
            Dúvidas
          </a>
          <a
            href="#reserva"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            Contato
          </a>
        </nav>
      </header>

      <Hero />
      <Highlights />
      <Feedbacks />
      <Faq />
      <ReserveSection />

      <footer className="border-t py-8 text-center font-display text-xs text-muted-foreground">
        © {new Date().getFullYear()} Inglês com João
      </footer>
    </main>
  );
}
