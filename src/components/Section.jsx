import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, children, dark = false, className = "" }) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden px-6 py-24 ${
        dark ? "bg-navy-900 text-white" : "bg-mist text-navy-900"
      } ${className}`}
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-2xl"
          >
            {eyebrow && (
              <p
                className={`section-eyebrow mb-3 text-xs font-semibold uppercase ${
                  dark ? "text-sky-400" : "text-sky-600"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
