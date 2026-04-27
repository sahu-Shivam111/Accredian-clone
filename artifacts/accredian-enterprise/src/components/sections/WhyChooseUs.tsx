import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { Target, TrendingUp, Users, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: Target,
    title: "Outcome-Driven Curriculum",
    description: "Every module is designed backward from the specific business problems your team needs to solve."
  },
  {
    icon: TrendingUp,
    title: "Measurable ROI",
    description: "Track capability uplift through pre-and post-assessments, capstone projects, and real-world application."
  },
  {
    icon: Users,
    title: "Top-Tier Faculty",
    description: "Learn directly from IIM/IIT alumni and industry practitioners who have built data products at global scale."
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Support",
    description: "Dedicated success managers, SLA-backed delivery, and custom cohort scheduling to fit your calendar."
  }
];

export function WhyChooseUs() {
  return (
    <Section id="why-choose-us" className="bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")" }}></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

      <Container className="relative z-10">
        <SectionHeading
          title="Why enterprises choose Accredian"
          subtitle="We don't just deliver content; we build capability. Our approach is tailored for corporate environments where time is scarce and results matter."
          badge="The Accredian Advantage"
          className="[&>h2]:text-white [&>p]:text-slate-400 [&>span]:bg-white/10 [&>span]:text-blue-400"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-2">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 sm:mb-6 text-blue-400">
                <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
