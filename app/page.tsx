import { Faq } from "@/components/Faq";
import { Feedbacks } from "@/components/Feedbacks";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { ReserveSection } from "@/components/ReserveSection";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import logo from "./logo.svg";
import logoBranco from "./logo-branco.svg";

const imageSrc = (file: string | { src: string }): string => (typeof file === "string" ? file : file.src);

export default function HomePage() {
  const logoSrc = imageSrc(logo);
  const logoBrancoSrc = imageSrc(logoBranco);

  return (
    <main id="topo" className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-6 py-5">
        <a href="#topo" aria-label="Inglês com João" className="shrink-0">
          <img src={logoSrc} alt="" className="logo-on-light h-20 w-auto" />
          <img src={logoBrancoSrc} alt="" className="logo-on-dark h-20 w-auto" />
        </a>
        <nav className="flex items-center gap-3 sm:gap-4">
          <a href="#faq" className="text-xs font-semibold text-muted-foreground hover:text-foreground">
            Dúvidas
          </a>
          <a
            href="#reserva"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            Contato
          </a>
          <ThemeSwitch />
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
