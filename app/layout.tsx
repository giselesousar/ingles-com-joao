import type { Metadata } from "next";
import { Open_Sans, Raleway } from "next/font/google";
import { ThemeRoot } from "@/components/ThemeRoot";
import { basePath } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inglês com João — Conversação e inglês do dia a dia",
  description:
    "Curso de 5 meses com 2 aulas ao vivo por semana, à noite. Para maiores de 16 anos. R$ 160 por mês.",
  openGraph: {
    title: "Inglês com João",
    description: "Conversação e inglês do dia a dia, ao vivo, 2x por semana.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: `${basePath}/icons/favicon-16x16.png`, sizes: "16x16", type: "image/png" },
      { url: `${basePath}/icons/favicon-32x32.png`, sizes: "32x32", type: "image/png" },
      { url: `${basePath}/icons/favicon-48x48.png`, sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${openSans.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeRoot>{children}</ThemeRoot>
      </body>
    </html>
  );
}
