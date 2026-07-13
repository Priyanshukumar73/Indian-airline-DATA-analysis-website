import { motion } from "framer-motion";
import { Target, FileQuestion, Database, ListChecks } from "lucide-react";
import Section from "./Section";
import KpiCounter from "./KpiCounter";
import { projectOverview, kpis } from "../data/notebookData";

const OVERVIEW_CARDS = [
  {
    icon: FileQuestion,
    title: "Problem Statement",
    text: projectOverview.problemStatement,
  },
  {
    icon: Target,
    title: "Objective",
    text: projectOverview.objective,
  },
  {
    icon: Database,
    title: "Dataset Description",
    text: projectOverview.datasetDescription,
  },
];

export default function ProjectOverview() {
  return (
    <Section id="overview" eyebrow="Project Overview" title="From raw CSV to airline pricing insight">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {OVERVIEW_CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group rounded-2xl border border-cloud bg-white p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-glass"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-sky-400 transition-colors group-hover:bg-sky-500 group-hover:text-navy-950">
              <card.icon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-navy-900">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/70">{card.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-8 rounded-2xl border border-cloud bg-white p-7 shadow-sm"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-500">
            <ListChecks className="h-5 w-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-navy-900">Features Used</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {projectOverview.featuresUsed.map((f) => (
            <span
              key={f}
              className="rounded-full border border-sky-500/20 bg-sky-500/5 px-3.5 py-1.5 font-mono text-xs text-navy-800"
            >
              {f}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((kpi) => (
          <KpiCounter key={kpi.label} {...kpi} />
        ))}
      </div>
    </Section>
  );
}
