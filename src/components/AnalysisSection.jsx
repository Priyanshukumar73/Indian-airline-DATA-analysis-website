import { motion } from "framer-motion";
import Section from "./Section";
import { analysisSections } from "../data/notebookData";

export default function AnalysisSection() {
  return (
    <Section
      id="analysis"
      eyebrow="Notebook Breakdown"
      title="Every analysis performed in the notebook"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {analysisSections.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-cloud bg-white p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-glass"
          >
            <span className="font-display text-4xl font-bold text-cloud transition-colors group-hover:text-sky-500/30">
              {item.number}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
              {item.title}
            </h3>
            <p className="mt-2 text-sm italic text-navy-900/50">“{item.question}”</p>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/70">{item.summary}</p>
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-sky-500 to-gold-500 transition-all duration-500 group-hover:w-full" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
