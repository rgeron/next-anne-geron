import type { Metadata } from "next";
import { OfferQuote } from "@/components/offer-quote";

export const metadata: Metadata = {
  title: "Demande de devis formation | Anne Géron",
  description: "Demandez un devis personnalisé pour vos besoins en formation",
};

export default function DevisPage() {
  return <OfferQuote type="formation" />;
}
