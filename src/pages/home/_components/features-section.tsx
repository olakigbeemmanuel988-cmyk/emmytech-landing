import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { BookOpen, Rocket, Brain, TrendingUp, Shield, Zap } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Proven Strategies", description: "150+ tested AI & technology strategies that actually deliver measurable results.", color: "#4285F4" },
  { icon: Rocket, title: "Step-by-Step Guides", description: "Detailed implementation guides to deploy advanced tech solutions faster.", color: "#10A37F" },
  { icon: Brain, title: "AI Visibility", description: "Get featured in ChatGPT, Gemini, Perplexity & more AI-driven platforms.", color: "#6C63FF" },
  { icon: TrendingUp, title: "Traffic & Revenue", description: "Drive organic growth, qualified leads, and scalable revenue on autopilot.", color: "#F59E0B" },
  { icon: Shield, title: "Future-Proof Tech", description: "Stay ahead with strategies designed for tomorrow's technology landscape.", color: "#EC4899" },
  { icon: Zap, title: "Instant Deployment", description: "Launch and iterate fast with pre-built frameworks and automation tools.", color: "#14B8A6" },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = feature.icon;
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative p-6 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm cursor-default overflow-hidden">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${feature.color}15 0%, transparent 70%)` }} />
      <div className="relative w-11 h-11 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}>
        <Icon className="w-5 h-5" style={{ color: feature.color }} />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-2">{feature.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(to right, transparent, ${feature.color}60, transparent)` }} />
    </motion.div>
  );
}

export default function FeaturesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  return (
    <section id="solutions" className="relative py-28 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-5">Everything You Need</motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 text-balance">
            Grow Traffic & <span className="text-primary">Revenue</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto">A complete technology playbook engineered for the AI-first era.</motion.p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => <FeatureCard key={feature.title} feature={feature} index={i} />)}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
