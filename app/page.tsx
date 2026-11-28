import { AboutSection } from "@/components/about-section";
import { Hero } from "@/components/my-hero";
import { OffersSection } from "@/components/offers-section";
import { PartnersSection } from "@/components/partners-section";
import { ProjectsSection } from "@/components/projects-section";

export default function Home() {
  return (
    <>
      <Hero />
      <OffersSection />
      <AboutSection />
      <PartnersSection />
      <ProjectsSection />
    </>
  );
}
