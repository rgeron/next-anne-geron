import { Footer } from "@/components/my-footer";
import { Header } from "@/components/my-header";
import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import "@fontsource-variable/roboto/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anne Géron",
  description: "Anne Géron, gérontoloque et spécialiste du bien vieillir",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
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
        <Header />
        <main className="grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
