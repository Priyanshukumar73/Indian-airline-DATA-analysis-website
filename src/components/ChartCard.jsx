import { motion } from "framer-motion";

export default function ChartCard({ title, description, children, delay = 0, wide = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay }}
      className={`group rounded-2xl border border-cloud bg-white p-6 shadow-sm transition-all hover:shadow-glass sm:p-7 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <h3 className="font-display text-lg font-semibold text-navy-900">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-navy-900/60">
          {description}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </motion.div>
  );
}
