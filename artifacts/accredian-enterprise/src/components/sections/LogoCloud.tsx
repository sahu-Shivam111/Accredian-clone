import { Container } from "@/components/ui/container";

const LOGOS = [
  { name: "Microsoft", url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" },
  { name: "Google", url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Tata", url: "https://upload.wikimedia.org/wikipedia/commons/8/86/Tata_logo.svg" },
  { name: "Infosys", url: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" },
  { name: "HDFC", url: "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg" },
];

export function LogoCloud() {
  return (
    <div className="py-10 sm:py-12 border-b border-slate-100 bg-white">
      <Container>
        <p className="text-center text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6 sm:mb-8">
          Trusted by leading enterprises globally
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {LOGOS.map((logo) => (
            <img
              key={logo.name}
              src={logo.url}
              alt={`${logo.name} logo`}
              className="h-5 sm:h-6 md:h-8 object-contain"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
