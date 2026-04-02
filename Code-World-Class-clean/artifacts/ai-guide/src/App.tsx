import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionGrid from "./components/SectionGrid";
import SectionView from "./components/SectionView";

type View = "home" | "section";

function Footer({ onHome }: { onHome: () => void }) {
  return (
    <footer className="border-t border-border/40 py-12 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <div className="gradient-text text-2xl font-black mb-3">AI & Prompt Engineering Mastery</div>
        <p className="text-muted-foreground text-sm mb-6">
          A complete guide in Tanglish (Tamil + English) — from AI basics to autonomous agent systems.
        </p>
        <button
          onClick={onHome}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to top
        </button>
        <div className="mt-8 text-xs text-muted-foreground/50">
          10 Sections • 1000+ Prompts • 195+ Pages of content
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState<View>("home");
  const [sectionId, setSectionId] = useState<string>("");

  const goHome = () => {
    setView("home");
    setSectionId("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goSection = (id: string) => {
    setSectionId(id);
    setView("section");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [view, sectionId]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onHome={goHome} onSection={goSection} />
      <div className="pt-16">
        <AnimatePresence mode="wait">
          {view === "home" ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Hero
                onStart={() => {
                  document
                    .getElementById("sections")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              />
              <SectionGrid onSelect={goSection} />
              <Footer onHome={goHome} />
            </motion.div>
          ) : (
            <motion.div
              key={`section-${sectionId}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SectionView
                sectionId={sectionId}
                onBack={goHome}
                onSectionChange={(id) => {
                  setSectionId(id);
                  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
                }}
              />
              <Footer onHome={goHome} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
