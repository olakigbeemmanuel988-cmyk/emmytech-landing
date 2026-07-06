import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { Star, Quote } from "lucide-react";

const stats = [
  { value: 2500, suffix: "+", label: "Happy Members" },
  { value: 150, suffix: "+", label: "Proven Strategies" },
  { value: 10, suffix: "M+", label: "Organic Visits Generated" },
];

const testimonials = [
  { name: "James R.", role: "Affiliate Marketer", avatar: "JR", rating: 5, text: "EmmyTech completely changed the way I approach digital strategy. The AI frameworks helped me get featured in ChatGPT and increase traffic like never before." },
  { name: "Sarah Chen", role: "SaaS Founder", avatar: "SC", rating: 5, text: "Within 30 days of implementing the strategies, our organic traffic tripled. The playbook is worth 10x the price. A must-have for any serious business." },
  { name: "Marcus D.", role: "Marketing Director", avatar: "MD", rating: 5, text: "We went from page 4 to page 1 on Google in under 6 weeks. The AI visibility strategies are next-level — I've never seen results this fast." },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function SocialProofSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length), 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="relative py-28 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-5">Trusted by Professionals</div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground text-balance">Marketers & <span className="text-primary">Business Owners</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <motion.div key={stat.label}
                initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 * i, duration: 0.6 }}
                className="text-center p-8 rounded-2xl border border-white/8 bg-white/2 relative group overflow-hidden">
                <div className="absolute inset-0 bg-primary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2"><AnimatedCounter value={stat.value} suffix={stat.suffix} /></div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative min-h-[280px]">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={false}
                animate={{ opacity: i === activeTestimonial ? 1 : 0, y: i === activeTestimonial ? 0 : 20, position: "absolute" as const }}
                transition={{ duration: 0.5, ease: "easeInOut" as const }}
                className="w-full p-8 rounded-2xl border border-white/10 bg-white/3"
                style={{ pointerEvents: i === activeTestimonial ? "auto" : "none" }}>
                <Quote className="w-8 h-8 text-primary/40 mb-4" />
                <div className="flex mb-4">{Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-primary text-primary" />)}</div>
                <p className="text-foreground/90 leading-relaxed mb-6 text-base">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-sm font-bold">{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {testimonials.map((t, i) => (
              <motion.button key={t.name} onClick={() => setActiveTestimonial(i)} whileHover={{ x: 4 }}
                className={`text-left p-4 rounded-xl border transition-all duration-300 cursor-pointer ${i === activeTestimonial ? "border-primary/40 bg-primary/8" : "border-white/6 bg-white/2 hover:border-white/12"}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary text-xs font-bold">{t.avatar}</div>
                  <div><div className="text-sm font-medium text-foreground">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{t.text}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
