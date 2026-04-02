import { motion } from "framer-motion";
import { sections } from "../data/content";

export default function SectionGrid({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <section id="sections" className="px-4 py-20 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <div className="text-sm font-semibold mb-3" style={{ color: "hsl(264 80% 65%)" }}>
          COMPLETE CURRICULUM
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
          10 Sections, Zero Fluff
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Each section builds on the previous. Start from Section 1 or jump to what you need most.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {sections.map((section, i) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <button
              onClick={() => onSelect(section.id)}
              className="w-full text-left glass rounded-3xl p-6 group transition-all duration-300 hover:scale-[1.02] hover:glow cursor-pointer"
              style={{ borderColor: `${section.accent}30` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{section.icon}</div>
                <div
                  className="text-xs font-black px-3 py-1 rounded-full"
                  style={{
                    background: `${section.accent}20`,
                    color: section.accent,
                  }}
                >
                  {section.number}
                </div>
              </div>

              <h3
                className={`text-lg font-bold mb-2 bg-gradient-to-r ${section.color} bg-clip-text text-transparent`}
              >
                {section.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                {section.subtitle}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {section.chapters.length} chapters
                </span>
                <span
                  className="text-xs font-semibold group-hover:translate-x-1 transition-transform"
                  style={{ color: section.accent }}
                >
                  Read →
                </span>
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
