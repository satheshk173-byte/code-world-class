import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronDown, ChevronRight } from "lucide-react";
import { sections } from "../data/content";
import ContentRenderer from "./ContentRenderer";

interface SectionViewProps {
  sectionId: string;
  onBack: () => void;
  onSectionChange: (id: string) => void;
}

export default function SectionView({ sectionId, onBack, onSectionChange }: SectionViewProps) {
  const [activeChapter, setActiveChapter] = useState(0);
  const section = sections.find((s) => s.id === sectionId);

  if (!section) return null;

  const sectionIndex = sections.findIndex((s) => s.id === sectionId);
  const prevSection = sections[sectionIndex - 1];
  const nextSection = sections[sectionIndex + 1];

  const chapter = section.chapters[activeChapter];

  return (
    <div className="min-h-screen">
      <div
        className="relative py-16 px-4"
        style={{
          background: `linear-gradient(135deg, hsl(222 47% 5%), hsl(222 47% 8%))`,
          borderBottom: `1px solid hsl(220 20% 15%)`,
        }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10"
            style={{ background: section.accent }}
          />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 text-sm"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Sections
          </button>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{section.icon}</span>
            <div>
              <div
                className="text-xs font-black mb-1"
                style={{ color: section.accent }}
              >
                SECTION {section.number}
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-foreground">{section.title}</h1>
              <p className="text-muted-foreground mt-1">{section.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-6">
            {section.chapters.map((ch, i) => (
              <button
                key={i}
                onClick={() => setActiveChapter(i)}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={
                  activeChapter === i
                    ? { background: section.accent, color: "#fff" }
                    : {
                        background: "hsl(220 20% 12%)",
                        color: "hsl(215 20% 55%)",
                        border: "1px solid hsl(220 20% 18%)",
                      }
                }
              >
                {i + 1}. {ch.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${sectionId}-${activeChapter}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="glass rounded-3xl p-8 mb-8">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border/40">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: section.accent }}
                >
                  {activeChapter + 1}
                </div>
                <h2 className="text-2xl font-bold text-foreground">{chapter.title}</h2>
              </div>
              <ContentRenderer content={chapter.content} />
            </div>

            <div className="flex items-center justify-between mt-8">
              <div className="flex items-center gap-3">
                {activeChapter > 0 && (
                  <button
                    onClick={() => setActiveChapter(activeChapter - 1)}
                    className="flex items-center gap-2 glass rounded-2xl px-5 py-3 text-sm font-medium transition-all duration-200 hover:scale-105"
                    style={{ color: section.accent, borderColor: `${section.accent}30` }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Chapter
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {section.chapters.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveChapter(i)}
                    className="w-2 h-2 rounded-full transition-all duration-200"
                    style={{
                      background: i === activeChapter ? section.accent : "hsl(220 20% 20%)",
                      transform: i === activeChapter ? "scale(1.4)" : "scale(1)",
                    }}
                  />
                ))}
              </div>

              <div>
                {activeChapter < section.chapters.length - 1 ? (
                  <button
                    onClick={() => setActiveChapter(activeChapter + 1)}
                    className="flex items-center gap-2 glass rounded-2xl px-5 py-3 text-sm font-medium transition-all duration-200 hover:scale-105"
                    style={{ color: section.accent, borderColor: `${section.accent}30` }}
                  >
                    Next Chapter <ChevronRight className="w-4 h-4" />
                  </button>
                ) : nextSection ? (
                  <button
                    onClick={() => { onSectionChange(nextSection.id); setActiveChapter(0); }}
                    className="flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-105"
                    style={{ background: `linear-gradient(135deg, hsl(264 80% 65%), hsl(197 80% 60%))` }}
                  >
                    Next Section: {nextSection.title} <ChevronRight className="w-4 h-4" />
                  </button>
                ) : null}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-border/40 px-4 py-8 max-w-5xl mx-auto">
        <div className="text-center text-sm text-muted-foreground mb-6">
          Continue to another section
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => { onSectionChange(s.id); setActiveChapter(0); }}
              className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm transition-all duration-200 hover:scale-105"
              style={
                s.id === sectionId
                  ? { borderColor: `${s.accent}50`, color: s.accent }
                  : { color: "hsl(215 20% 55%)" }
              }
            >
              {s.icon} {s.number}. {s.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
