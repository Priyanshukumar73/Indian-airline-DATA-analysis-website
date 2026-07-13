import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Section from "./Section";
import { keyFindings } from "../data/notebookData";

export default function KeyFindings() {
  return (
    <Section id="findings" dark eyebrow="Key Findings" title="What the notebook's analysis revealed">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {keyFindings.map((finding, i) => {
          const Icon = Icons[finding.icon] || Icons.Plane;
          return (
            <motion.div
              key={finding.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="glass rounded-2xl p-6 transition-all hover:-translate-y-1.5 hover:shadow-gold"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/15 text-gold-500">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-white">{finding.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cloud/70">{finding.text}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
