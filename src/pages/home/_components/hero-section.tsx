import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

const techBadges = [
  { label: "Google", color: "#4285F4", x: "72%", y: "15%" },
  { label: "ChatGPT", color: "#10A37F", x: "78%", y: "38%" },
  { label: "Perplexity", color: "#6C63FF", x: "68%", y: "62%" },
  { label: "Bing", color: "#00A4EF", x: "80%", y: "75%" },
  { label: "Gemini", color: "#EA4335", x: "58%", y: "80%" },
];

const words = ["Rank Higher.", "Get Seen", "Everywhere."];

function AnimatedWord({ word, delay }: { word: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 60, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const }}
      className="block"
    >
      {word}
    </motion.span>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hasReducedMotion, setHasReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setHasReducedMotion(mq.matches);
  }, []);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const orb1X = useTransform(smoothX, [0, 1], [-30, 30]);
  const orb1Y = useTransform(smoothY, [0, 1], [-20, 20]);
  const orb2X = useTransform(smoothX, [0, 1], [30, -30]);
  const orb2Y = useTransform(smoothY, [0, 1], [20, -20]);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (hasReducedMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.62 0.22 264 / 15%), transparent)" }}
    >
      <motion.div style={{ x: orb1X, y: orb1Y }}
        className="absolute top-[15%] right-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        animate={hasReducedMotion ? {} : { scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" as const }}>
        <div className="w-full h-full rounded-full bg-primary/20 blur-[80px]" />
      </motion.div>

      <motion.div style={{ x: orb2X, y: orb2Y }}
        className="absolute bottom-[20%] left-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
        animate={hasReducedMotion ? {} : { scale: [1.1, 1, 1.1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" as const, delay: 2 }}>
        <div className="w-full h-full rounded-full bg-violet-500/15 blur-[100px]" />
      </motion.div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="absolute inset-0 hidden lg:block pointer-events-none">
        {techBadges.map((badge, i) => (
          <motion.div key={badge.label} className="absolute"
            style={{ left: badge.x, top: badge.y }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1 + i * 0.15, duration: 0.6 },
              scale: { delay: 1 + i * 0.15, duration: 0.6, type: "spring" as const },
              y: { delay: 1 + i * 0.15, duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" as const },
            }}>
            <div className="px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm border"
              style={{ background: `${badge.color}22`, borderColor: `${badge.color}44`, color: badge.color, boxShadow: `0 0 12px ${badge.color}33` }}>
              {badge.label}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-8">
          <Sparkles className="w-3 h-3" />
          The Future of AI Technology is Here
        </motion.div>

        <div className="overflow-hidden mb-4">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] text-foreground">
            <AnimatedWord word={words[0]} delay={0.4} />
            <AnimatedWord word={words[1]} delay={0.55} />
            <motion.span
              initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
              className="block text-primary">
              {words[2]}
            </motion.span>
          </h1>
        </div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
          150+ proven AI & technology strategies to help you dominate Google, Bing, ChatGPT, Gemini, Perplexity — and drive unlimited traffic, leads, and revenue.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a href="#pricing"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px oklch(0.62 0.22 264 / 50%)" }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base transition-all duration-300 cursor-pointer">
            Get Instant Access
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>
          <motion.div whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer">
            <div className="text-left">
              <div className="text-xs text-muted-foreground line-through">$179</div>
              <div className="text-sm font-bold text-foreground">One-Time $79</div>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-xs text-muted-foreground">Lifetime Access</div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
          {["150+ Tested Strategies", "Step-by-Step Guides", "AI & Automation Focused", "One-Time Payment"].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <div className="w-1 h-1 rounded-full bg-primary" />
              {item}
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" as const }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
