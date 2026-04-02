import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, BookOpen } from "lucide-react";
import { sections } from "../data/content";

interface NavbarProps {
  onHome: () => void;
  onSection: (id: string) => void;
}

export default function Navbar({ onHome, onSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={onHome}
          className="flex items-center gap-3 font-bold text-lg"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsl(264 80% 65%), hsl(197 80% 60%))" }}
          >
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="gradient-text hidden sm:block">AI Mastery</span>
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {sections.slice(0, 5).map((s) => (
            <button
              key={s.id}
              onClick={() => onSection(s.id)}
              className="px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {s.icon} {s.title}
            </button>
          ))}
          <span className="text-border">|</span>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            More sections...
          </button>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg glass"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass border-t border-border/40 px-4 py-4"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 max-w-7xl mx-auto">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => { onSection(s.id); setMenuOpen(false); }}
                className="flex items-center gap-2 p-3 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all text-left"
              >
                <span>{s.icon}</span>
                <div>
                  <div className="font-medium text-foreground">{s.title}</div>
                  <div className="text-xs text-muted-foreground">{s.number}</div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
