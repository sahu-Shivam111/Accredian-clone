import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Needs Assessment",
    description: "We map your team's current capabilities against your business goals to identify skill gaps."
  },
  {
    number: "02",
    title: "Customized Cohort",
    description: "We tailor case studies, datasets, and examples to your specific industry and context."
  },
  {
    number: "03",
    title: "Immersive Learning",
    description: "Live interactive sessions, hands-on labs, and continuous mentorship from industry experts."
  },
  {
    number: "04",
    title: "Capstone & ROI",
    description: "Learners solve real internal business problems, demonstrating immediate return on investment."
  }
];

export function Methodology() {
  return (
    <Section id="methodology" className="bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="The proven path to capability building"
              subtitle="Our methodology bridges the gap between theoretical knowledge and practical business application."
              align="left"
              badge="How it works"
            />

            <div className="space-y-6 sm:space-y-8 mt-10 sm:mt-12">
              {STEPS.map((step, i) => (
                <div key={i} className="flex gap-6 relative group">
                  {/* Connecting Line */}
                  {i !== STEPS.length - 1 && (
                    <div className="absolute left-[1.1rem] top-12 bottom-[-2rem] w-[2px] bg-slate-100 group-hover:bg-primary/30 transition-colors"></div>
                  )}
                  
                  <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md shadow-primary/20">
                    {step.number}
                  </div>
                  
                  <div className="pt-1 pb-4">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[420px] sm:h-[520px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop" 
              alt="Team training session"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-transparent mix-blend-multiply"></div>
            
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 rounded-2xl text-white">
              <p className="text-base sm:text-lg font-medium italic mb-4">"The capstone projects alone generated enough value to pay for the entire training program twice over."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-300">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" className="w-full h-full" />
                </div>
                <div>
                  <p className="font-bold text-sm">VP of Data Engineering</p>
                  <p className="text-xs text-white/80">Global Financial Services Firm</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
