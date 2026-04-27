import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CTA() {
  const handleCTA = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")" }}></div>
      <div className="absolute top-[-50%] right-[-10%] w-[800px] h-[800px] bg-blue-400/30 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      
      <Container className="relative z-10 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 sm:mb-6 max-w-3xl mx-auto tracking-tight">
          Ready to build a future-proof organization?
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 sm:mb-10 max-w-2xl mx-auto">
          Join the world's leading companies who trust Accredian to upskill their workforce in Data, AI, and Product.
        </p>
        <Button 
          size="lg" 
          variant="secondary" 
          className="rounded-full px-8 sm:px-10 h-12 sm:h-14 text-base sm:text-lg font-bold text-primary hover:bg-white hover:scale-105 transition-all shadow-xl shadow-black/10"
          onClick={handleCTA}
        >
          Talk to an Expert
        </Button>
      </Container>
    </section>
  );
}
