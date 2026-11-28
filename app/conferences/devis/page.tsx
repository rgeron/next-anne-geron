import type { Metadata } from "next";
import { OfferQuote } from "@/components/offer-quote";

export const metadata: Metadata = {
  title: "Demande de devis conférence | Anne Géron",
  description:
    "Demandez un devis personnalisé pour vos besoins en conférence ou atelier",
};

export default function DevisPage() {
  return <OfferQuote type="conference" />;
}
