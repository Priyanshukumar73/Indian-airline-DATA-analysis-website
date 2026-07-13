import { motion } from "framer-motion";
import { PlaneTakeoff } from "lucide-react";
import Section from "./Section";
import { conclusion } from "../data/notebookData";

export default function Conclusion() {
  return (
    <Section id="conclusion" eyebrow="Conclusion" title={conclusion.heading}>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl text-navy-900/70"
      >
        {conclusion.intro}
      </motion.p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {conclusion.points.map((point, i) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-2xl border border-cloud bg-white p-7 shadow-sm"
          >
            <h3 className="font-display text-lg font-semibold text-navy-900">{point.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{point.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative mt-10 overflow-hidden rounded-2xl bg-navy-900 p-8 text-white sm:p-10"
      >
        <PlaneTakeoff className="absolute -right-4 -top-4 h-32 w-32 text-sky-500/10" />
        <p className="section-eyebrow mb-3 text-xs font-semibold uppercase text-gold-500">
          Final Takeaway
        </p>
        <p className="relative max-w-3xl text-lg font-medium leading-relaxed text-cloud/90">
          {conclusion.finalTakeaway}
        </p>
      </motion.div>
    </Section>
  );
}
