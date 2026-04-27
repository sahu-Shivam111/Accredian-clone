import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useCreateLead } from "@workspace/api-client-react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(120),
  workEmail: z.string().email("Please enter a valid work email address"),
  company: z.string().min(1, "Company name is required").max(160),
  phone: z.string().min(5, "Phone number is required").max(32),
  teamSize: z.enum(["1-50", "51-200", "201-500", "501-1000", "1000+"]),
  interest: z.enum([
    "Data & AI",
    "Product Management",
    "Leadership",
    "Digital Transformation",
    "Custom Program"
  ]),
  message: z.string().max(1000).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function LeadForm() {
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      company: "",
      phone: "",
      message: "",
    },
  });

  const { mutate: submitLead, isPending } = useCreateLead({
    mutation: {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        toast({
          title: "Request submitted successfully",
          description: "Our enterprise team will get back to you within 24 hours.",
        });
        setTimeout(() => setIsSuccess(false), 5000);
      },
      onError: (error) => {
        toast({
          title: "Something went wrong",
          description: "Please try again later or contact us directly.",
          variant: "destructive",
        });
        console.error(error);
      }
    }
  });

  const onSubmit = (data: FormValues) => {
    submitLead({ data });
  };

  return (
    <Section id="contact" className="bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-24 items-start">
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 sm:mb-6">
              Get in touch
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4 sm:mb-6">
              Ready to upskill your enterprise?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-10">
              Speak with our learning advisors to understand how Accredian can help you build future-ready capabilities across your organization.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Customized Proposals</h4>
                  <p className="text-slate-600 text-sm">Get a tailored learning path designed for your team's specific goals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Dedicated Account Manager</h4>
                  <p className="text-slate-600 text-sm">One point of contact to ensure seamless delivery and success.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
                <p className="text-slate-600">
                  Thank you for your interest. One of our enterprise learning advisors will contact you shortly.
                </p>
                <Button 
                  variant="outline" 
                  className="mt-8"
                  onClick={() => setIsSuccess(false)}
                >
                  Submit another request
                </Button>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-white h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="workEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Work Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@company.com" className="bg-white h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Company</FormLabel>
                          <FormControl>
                            <Input placeholder="Company Ltd." className="bg-white h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Phone Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+1 (555) 000-0000" className="bg-white h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="teamSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Team Size to Train</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white h-12">
                                <SelectValue placeholder="Select team size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1-50">1-50 learners</SelectItem>
                              <SelectItem value="51-200">51-200 learners</SelectItem>
                              <SelectItem value="201-500">201-500 learners</SelectItem>
                              <SelectItem value="501-1000">501-1000 learners</SelectItem>
                              <SelectItem value="1000+">1000+ learners</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="interest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-900 font-semibold">Primary Interest</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white h-12">
                                <SelectValue placeholder="Select program" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Data & AI">Data & AI</SelectItem>
                              <SelectItem value="Product Management">Product Management</SelectItem>
                              <SelectItem value="Leadership">Leadership</SelectItem>
                              <SelectItem value="Digital Transformation">Digital Transformation</SelectItem>
                              <SelectItem value="Custom Program">Custom Program</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-900 font-semibold">Additional Details (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your specific goals or challenges..." 
                            className="resize-none bg-white min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-14 text-base font-bold rounded-xl"
                    disabled={isPending}
                  >
                    {isPending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    {isPending ? "Submitting..." : "Get a Proposal"}
                  </Button>
                  <p className="text-xs text-center text-slate-500 mt-4">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              </Form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
