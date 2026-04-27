import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { useListPrograms, getListProgramsQueryKey } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Clock, MonitorPlay, Layers } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function Programs() {
  const { data: programs, isLoading } = useListPrograms({
    query: { queryKey: getListProgramsQueryKey() }
  });

  return (
    <Section id="programs" className="bg-white">
      <Container>
        <SectionHeading
          title="Transformative learning paths"
          subtitle="Cohort-based programs designed to build hard skills and drive immediate business impact."
          badge="Our Programs"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 p-6 flex flex-col h-full">
                <Skeleton className="h-6 w-24 mb-4" />
                <Skeleton className="h-8 w-full mb-2" />
                <Skeleton className="h-20 w-full mb-6" />
                <div className="flex gap-4 mt-auto">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))
          ) : (
            programs?.map((program, i) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="p-5 sm:p-6 md:p-8 flex flex-col h-full relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                  
                  <Badge variant="secondary" className="w-fit mb-4 sm:mb-6 bg-slate-100 text-slate-700 hover:bg-slate-200 border-none px-3 py-1">
                    {program.category}
                  </Badge>
                  
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-slate-600 mb-6 sm:mb-8 line-clamp-3">
                    {program.description}
                  </p>

                  <div className="mt-auto space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="w-4 h-4 text-primary/70" />
                        <span>{program.durationWeeks} Weeks</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MonitorPlay className="w-4 h-4 text-primary/70" />
                        <span>{program.format}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600 col-span-2">
                        <Layers className="w-4 h-4 text-primary/70" />
                        <span>{program.level}</span>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Key Outcomes</h4>
                      <ul className="space-y-2">
                        {program.outcomes.slice(0, 3).map((outcome, j) => (
                          <li key={j} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </Container>
    </Section>
  );
}
