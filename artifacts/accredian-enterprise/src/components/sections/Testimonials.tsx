import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";
import { Star, Quote } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function Testimonials() {
  const { data: testimonials, isLoading } = useListTestimonials({
    query: { queryKey: getListTestimonialsQueryKey() }
  });

  return (
    <Section id="testimonials" className="bg-slate-50">
      <Container>
        <SectionHeading
          title="Don't just take our word for it"
          subtitle="Hear from leaders who have transformed their organizations with Accredian's enterprise learning programs."
          badge="Success Stories"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-2">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
                <Skeleton className="h-4 w-24 mb-6" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3 mb-8" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div>
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            testimonials?.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 relative group hover:shadow-lg hover:border-primary/20 transition-all duration-300 flex flex-col"
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-slate-100 group-hover:text-primary/10 transition-colors" />
                
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "fill-slate-100 text-slate-100"}`}
                    />
                  ))}
                </div>

                <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 flex-grow">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center gap-3 sm:gap-4 mt-auto pt-5 sm:pt-6 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.authorName.replace(' ', '')}`} 
                      alt={testimonial.authorName} 
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.authorName}</h4>
                    <p className="text-xs text-slate-500">{testimonial.authorTitle}</p>
                    <p className="text-xs font-semibold text-primary mt-0.5">{testimonial.company}</p>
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
