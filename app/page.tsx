import {
  CollaborationBrandPrinciples,
  Footer,
  GpsAndSteps,
  Header,
  Hero,
  PortalSection,
  ProblemAndDifference,
  TestimonialsCaptureFaqContact,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemAndDifference />
        <PortalSection />
        <GpsAndSteps />
        <CollaborationBrandPrinciples />
        <TestimonialsCaptureFaqContact />
      </main>
      <Footer />
    </>
  );
}
