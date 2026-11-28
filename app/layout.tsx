import { Footer } from "@/components/my-footer";
import { Header } from "@/components/my-header";
import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/roboto/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anne Géron",
  description: "Anne Géron, gérontologue et spécialiste du bien vieillir",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://sdk.hellouniweb.com/base/main.js"
            data-account="lZOzpEvf"
          />
        )}
        <a
          href="#contenu"
          className="site-focus fixed top-3 left-3 z-50 inline-flex min-h-11 -translate-y-24 items-center rounded-md bg-white px-4 font-semibold text-site-forest focus:translate-y-0"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
