/**
 * Layout raiz (Fase 0 — não editar nas sessões; peça mudanças no relatório).
 */
import type { Metadata, Viewport } from "next";
import { Anybody, Fraunces, Martian_Mono } from "next/font/google";
import { Suspense } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { DemoBadge } from "@/components/layout/DemoBadge";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Cursor } from "@/components/ui/Cursor";
import { PageTransition } from "@/components/ui/PageTransition";
import { Toaster } from "@/components/ui/Toaster";
import { brand } from "@/content/brand";
import { ui } from "@/content/ui";
import { CartHydrator } from "@/lib/cart/CartHydrator";
import { ScrollRefreshOnRoute, SmoothScroll } from "@/lib/smooth-scroll";
import { brandCss } from "@/lib/theme";
import { ThemeScroller } from "@/lib/theme-scroller";

/** Títulos: largura (wdth 50–150) e peso animáveis — o "smash" da tipografia. */
const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

/** Voz editorial e notas de chef (itálico com eixos SOFT/WONK). */
const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

/** Comanda, preços, rótulos e contadores. */
const mono = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: brand.seo.title, template: `%s · ${brand.name}` },
  description: brand.seo.description,
  // protótipo de demonstração: fora dos buscadores
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: brand.themes[brand.defaultTheme].bg,
};

/** ?motion=reduce força movimento reduzido nesta aba (?motion=full desfaz). Roda antes da pintura. */
const motionScript = `(function(){try{var k='atica-motion',p=new URLSearchParams(location.search).get('motion');if(p==='reduce')sessionStorage.setItem(k,'reduce');else if(p==='full')sessionStorage.removeItem(k);if(sessionStorage.getItem(k)==='reduce')document.documentElement.setAttribute('data-motion','reduce');}catch(e){}})();`;

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
      data-page-theme={brand.defaultTheme}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <style dangerouslySetInnerHTML={{ __html: brandCss(brand) }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          {ui.skipLink}
        </a>
        <SmoothScroll />
        <Suspense fallback={null}>
          <ScrollRefreshOnRoute />
        </Suspense>
        <ThemeScroller />
        <CartHydrator />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        {modal}
        <CartDrawer />
        <Toaster />
        <Cursor />
        <PageTransition />
        <DemoBadge />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
