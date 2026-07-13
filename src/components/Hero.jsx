import { motion } from "framer-motion";
import { ArrowDown, Plane } from "lucide-react";
import AviationBackdrop from "./AviationBackdrop";
import { projectOverview } from "../data/notebookData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 pt-24"
    >
      <AviationBackdrop variant="dark" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/5 px-4 py-1.5 text-xs font-semibold uppercase text-sky-400"
          >
            <Plane className="h-3.5 w-3.5 -rotate-45" />
            Exploratory Data Analysis · Notebook Portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Airline Data Analysis
            <span className="block text-gradient">Flight Path to Insight</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-cloud/80"
          >
            {projectOverview.objective}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#overview")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-sky-500 px-7 py-3.5 font-semibold text-navy-950 shadow-[0_8px_30px_rgba(63,169,245,0.35)] transition-all hover:scale-105 hover:bg-sky-400"
            >
              Explore Analysis
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <span className="text-sm text-cloud/50">
              300,153 rows · 12 columns · Indian Airlines.csv
            </span>
          </motion.div>
        </div>

        {/* Signature element: radar-style flight path illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          <div className="absolute inset-0 rounded-full border border-sky-400/20" />
          <div className="absolute inset-8 rounded-full border border-sky-400/15" />
          <div className="absolute inset-16 rounded-full border border-sky-400/10" />
          <div className="absolute inset-24 rounded-full border border-gold-500/20" />

          <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full">
            <g stroke="#3FA9F5" strokeWidth="1.4" strokeDasharray="4 6" fill="none" opacity="0.5">
              <path d="M150,150 L60,90" />
              <path d="M150,150 L240,80" />
              <path d="M150,150 L70,220" />
              <path d="M150,150 L230,230" />
              <path d="M150,150 L150,30" />
              <path d="M150,150 L260,150" />
            </g>
            {[
              [60, 90],
              [240, 80],
              [70, 220],
              [230, 230],
              [150, 30],
              [260, 150],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="4" fill="#D4AF37" />
            ))}
            <circle cx="150" cy="150" r="6" fill="#3FA9F5" />
          </svg>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="relative flex h-24 w-24 items-center justify-center rounded-full bg-sky-500/10 ring-1 ring-sky-400/40"
          >
            <Plane className="h-9 w-9 -rotate-45 text-sky-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
