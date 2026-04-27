import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGetStatsSummary, getGetStatsSummaryQueryKey } from "@workspace/api-client-react";
import { Users, Building2, BookOpen, Smile, Globe } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function Stats() {
  const { data: stats, isLoading } = useGetStatsSummary({
    query: { queryKey: getGetStatsSummaryQueryKey() }
  });

  const statItems = [
    {
      label: "Learners Trained",
      value: stats?.learnersTrained.toLocaleString() || "0",
      icon: Users,
    },
    {
      label: "Enterprise Clients",
      value: stats?.enterpriseClients.toLocaleString() || "0",
      icon: Building2,
    },
    {
      label: "Programs Delivered",
      value: stats?.programsDelivered.toLocaleString() || "0",
      icon: BookOpen,
    },
    {
      label: "Countries Served",
      value: stats?.countriesServed.toLocaleString() || "0",
      icon: Globe,
    },
    {
      label: "Satisfaction Score",
      value: stats ? `${stats.satisfactionScore}%` : "0%",
      icon: Smile,
    },
  ];

  return (
    <Section className="bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <Container className="relative">
        <SectionHeading
          title="Delivering outcomes at scale"
          subtitle="We partner with the world's leading organizations to build future-ready teams."
          badge="Global Impact"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center p-5 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <Skeleton className="h-10 w-10 rounded-full mb-4" />
                  <Skeleton className="h-8 w-20 mb-2" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))
            : statItems.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center p-5 sm:p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-primary/20 transition-all group"
                >
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 text-primary group-hover:scale-110 transition-transform">
                    <stat.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                    {stat.value}
                    {stat.label !== "Satisfaction Score" && "+"}
                  </div>
                  <div className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
        </div>
      </Container>
    </Section>
  );
}
