import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { LogoCloud } from "@/components/sections/LogoCloud";
import { Stats } from "@/components/sections/Stats";
import { Programs } from "@/components/sections/Programs";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Methodology } from "@/components/sections/Methodology";
import { Testimonials } from "@/components/sections/Testimonials";
import { LeadForm } from "@/components/sections/LeadForm";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <LogoCloud />
        <Stats />
        <Programs />
        <WhyChooseUs />
        <Methodology />
        <Testimonials />
        <LeadForm />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
