import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { IntroBlinds } from "@/components/layout/IntroBlinds";
import { INTRO_SCRIPT } from "@/lib/intro-script";
import { interTight, jetbrainsMono } from "@/lib/fonts";
import { SITE } from "@/lib/constants";
import "./globals.css";

const TITLE = "Vinicius Arruda - Full Stack Developer";
const DESCRIPTION =
  "Desenvolvo produtos digitais do zero — do banco de dados à interface que o usuário toca.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: TITLE, description: DESCRIPTION, locale: "pt_BR", siteName: SITE.name },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: o script inline abaixo grava <html data-intro> antes da hidratação.
    <html lang="pt-BR" className={`${interTight.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="bg-bg text-body font-display antialiased">
        {/* Roda síncrono no parse, antes da primeira pintura (ver IntroBlinds) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <IntroBlinds />
        <SmoothScroll />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
