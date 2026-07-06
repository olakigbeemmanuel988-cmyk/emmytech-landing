import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { CheckCircle, ArrowRight } from "lucide-react";

const benefits = [
  "Rank higher on Google & Bing",
  "Get cited in AI answers",
  "Optimize content that converts",
  "Stay ahead of the competition",
  "Automate your growth engine",
  "Scale to millions of visitors",
];

export default function TechShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(contentRef, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section ref={sectionRef} id="technology" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div style={{ y: imgY }} className="relative order-2 lg:order-1">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
            <div className="bg-[#0f0f18] px-4 py-3 flex items-center gap-2 border-b border-white/8">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-4 bg-white/5 rounded px-3 py-1 text-xs text-muted-foreground font-mono">emmytech.io/dashboard</div>
            </div>
            <div className="bg-[#0a0a12] p-5 min-h-[320px]">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[{ label: "Rank Score", val: "94" }, { label: "AI Citations", val: "2.4k" }, { label: "Revenue", val: "$84k" }].map((stat) => (
                  <div key={stat.label} className="bg-white/4 rounded-xl p-3 border border-white/6">
                    <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                    <div className="text-lg font-bold text-foreground">{stat.val}</div>
                    <div className="text-xs text-emerald-400">↑ +12.4%</div>
                  </div>
                ))}
              </div>
              <div className="bg-white/3 rounded-xl p-4 border border-white/6">
                <div className="flex items-end gap-1.5 h-20">
                  {[30, 50, 40, 70, 55, 85, 65, 90, 75, 95, 80, 100].map((h, i) => (
                    <motion.div key={i} className="flex-1 rounded-sm"
                      style={{ background: `oklch(0.62 0.22 264 / ${30 + i * 5}%)`, height: `${h}%` }}
                      initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.5, ease: "easeOut" as const }} />
                  ))}
                </div>
                <div className="text-xs text-muted-foreground mt-2">Traffic growth over 12 months</div>
              </div>
            </div>
          </div>
          <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl -z-10" />
        </motion.div>

        <div ref={contentRef} className="order-1 lg:order-2">
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-5">Inside EmmyTech</div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-3 leading-tight">Your Playbook for <br /><span className="text-primary">AI Visibility</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-8">The most complete technology framework for businesses that want to dominate search, AI recommendations, and organic discovery.</p>
            <ul className="space-y-3 mb-8">
              {benefits.map((b, i) => (
                <motion.li key={b} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }}
                  className="flex items-center gap-3 text-sm text-foreground/90">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />{b}
                </motion.li>
              ))}
            </ul>
            <motion.a href="#pricing" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }} whileHover={{ scale: 1.04, x: 4 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/40 bg-primary/10 text-primary font-semibold text-sm cursor-pointer hover:bg-primary/20 transition-colors duration-200 group">
              Explore Strategies
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
