import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Check, ArrowRight, Zap } from "lucide-react";

const features = [
  "150+ Proven AI & Tech Strategies",
  "Step-by-Step Implementation Guides",
  "AI Visibility Frameworks",
  "Traffic & Revenue Optimization",
  "Future-Proof Technology Playbook",
  "Lifetime Access — No Recurring Fees",
  "Free Updates Forever",
  "Priority Support Community",
];

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="pricing" className="relative py-28 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/4 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-5">Simple Pricing</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">One Price. <span className="text-primary">Lifetime Access.</span></h2>
          <p className="text-muted-foreground text-lg">Pay once, get lifetime access to everything.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative rounded-3xl border border-primary/20 bg-[#0a0a14] overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-40 bg-primary/10 blur-3xl rounded-full" />
          <div className="relative p-8 sm:p-12">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold mb-6">
              <Zap className="w-3 h-3" />Best Value — Limited Time
            </motion.div>
            <div className="flex flex-col sm:flex-row sm:items-end gap-6 mb-10">
              <div>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-6xl sm:text-7xl font-bold text-foreground">$79</span>
                  <span className="text-2xl text-muted-foreground line-through">$179</span>
                </div>
                <div className="text-muted-foreground text-sm">One-time payment · No subscription</div>
              </div>
              <div className="sm:ml-auto">
                <motion.a href="#"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 50px oklch(0.62 0.22 264 / 55%)" }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-base cursor-pointer transition-all duration-300">
                  Get Access Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f, i) => (
                <motion.div key={f} initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-3 text-sm text-foreground/90">
                  <div className="w-5 h-5 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  {f}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center text-xs text-muted-foreground mt-6">Secure checkout · 30-day money-back guarantee · Instant access</motion.p>
      </div>
    </section>
  );
}
