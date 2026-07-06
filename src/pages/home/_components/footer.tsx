import { motion } from "motion/react";
import { Zap, Share2, Play, Briefcase } from "lucide-react";

const footerLinks = {
  "Quick Links": ["Strategies", "Technology", "Pricing", "Testimonials", "FAQ"],
  Legal: ["Terms of Use", "Privacy Policy", "Refund Policy", "Contact Us"],
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/8 bg-[#060609]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground">Emmy<span className="text-primary">Tech</span></span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">The ultimate technology playbook for AI-first businesses to grow traffic, leads, and revenue.</p>
            <div className="flex items-center gap-3 mt-5">
              {[Share2, Play, Briefcase].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ scale: 1.15 }}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-muted-foreground hover:border-primary/30 transition-colors duration-200 cursor-pointer">
                  <Icon className="w-3.5 h-3.5" />
                </motion.a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© {year} EmmyTech.io — All rights reserved.</span>
          <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />All systems operational</span>
        </div>
      </div>
    </footer>
  );
}
