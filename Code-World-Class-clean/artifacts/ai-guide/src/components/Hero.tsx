import { motion } from "framer-motion";
import { BookOpen, Zap, Brain, Code2 } from "lucide-react";

const stats = [
  { label: "Sections", value: "10" },
  { label: "Prompts", value: "1000+" },
  { label: "Pages", value: "195+" },
  { label: "Real Examples", value: "50+" },
];

const features = [
  { icon: Brain, text: "AI Foundations & LLMs" },
  { icon: Zap, text: "Prompt Frameworks" },
  { icon: Code2, text: "Python & Code Generation" },
  { icon: BookOpen, text: "1000+ Copy-Paste Prompts" },
];

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(264 80% 65%), transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(197 80% 60%), transparent)" }} />
        <div className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(220 20% 20% / 0.4) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 text-sm"
          style={{ borderColor: "hsl(264 80% 65% / 0.3)" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-muted-foreground">Complete Tanglish AI Mastery Guide</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-7xl font-black leading-tight mb-6"
        >
          <span className="gradient-text">AI & Prompt</span>
          <br />
          <span className="text-foreground">Engineering</span>
          <br />
          <span className="text-muted-foreground text-4xl md:text-5xl font-bold">Mastery Guide</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From AI basics to autonomous agent systems — a complete guide in Tanglish (Tamil + English).
          Learn frameworks, copy-paste prompts, Python automation, and build real apps using AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {features.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground">
              <Icon className="w-4 h-4" style={{ color: "hsl(264 80% 65%)" }} />
              {text}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={onStart}
            className="group relative px-8 py-4 rounded-2xl text-white font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
            style={{ background: "linear-gradient(135deg, hsl(264 80% 65%), hsl(197 80% 60%))" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Learning
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: "linear-gradient(135deg, hsl(264 80% 70%), hsl(197 80% 65%))" }} />
          </button>

          <a
            href="#sections"
            className="px-8 py-4 rounded-2xl font-semibold text-lg glass transition-all duration-300 hover:scale-105"
            style={{ borderColor: "hsl(264 80% 65% / 0.3)", color: "hsl(264 80% 65%)" }}
          >
            Browse Sections
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map(({ label, value }) => (
            <div key={label} className="glass rounded-2xl p-4 text-center glow">
              <div className="text-3xl font-black gradient-text">{value}</div>
              <div className="text-sm text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
