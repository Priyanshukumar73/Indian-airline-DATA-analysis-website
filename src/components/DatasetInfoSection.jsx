import { motion } from "framer-motion";
import { Rows3, Columns3, CheckCircle2, Copy } from "lucide-react";
import Section from "./Section";
import { datasetInfo } from "../data/notebookData";

export default function DatasetInfoSection() {
  return (
    <Section id="dataset" dark eyebrow="Data Insights" title="Dataset shape, structure & quality">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Shape + quality summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass col-span-1 flex flex-col gap-4 rounded-2xl p-7 lg:col-span-1"
        >
          <div className="flex items-center gap-3">
            <Rows3 className="h-5 w-5 text-sky-400" />
            <div>
              <p className="text-2xl font-bold font-display">{datasetInfo.shape.rows.toLocaleString("en-IN")}</p>
              <p className="text-xs text-cloud/60">Rows</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Columns3 className="h-5 w-5 text-sky-400" />
            <div>
              <p className="text-2xl font-bold font-display">{datasetInfo.shape.columns}</p>
              <p className="text-xs text-cloud/60">Columns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-gold-500" />
            <div>
              <p className="text-2xl font-bold font-display">0</p>
              <p className="text-xs text-cloud/60">Missing Values</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Copy className="h-5 w-5 text-gold-500" />
            <div>
              <p className="text-2xl font-bold font-display">{datasetInfo.duplicateRows}</p>
              <p className="text-xs text-cloud/60">Duplicate Rows</p>
            </div>
          </div>
        </motion.div>

        {/* Columns & dtypes table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass col-span-1 rounded-2xl p-7 lg:col-span-2"
        >
          <h3 className="mb-4 font-display text-lg font-semibold">Columns & Data Types</h3>
          <div className="max-h-72 overflow-y-auto pr-2">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-navy-900 text-cloud/50">
                <tr>
                  <th className="py-2 font-medium">Column</th>
                  <th className="py-2 font-medium">Dtype</th>
                  <th className="py-2 font-medium text-right">Missing</th>
                </tr>
              </thead>
              <tbody>
                {datasetInfo.dtypes.map((row, i) => (
                  <tr key={row.column} className="border-t border-white/10">
                    <td className="py-2 font-mono text-xs text-cloud/90">{row.column}</td>
                    <td className="py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-mono ${
                          row.dtype === "object"
                            ? "bg-sky-500/15 text-sky-400"
                            : "bg-gold-500/15 text-gold-500"
                        }`}
                      >
                        {row.dtype}
                      </span>
                    </td>
                    <td className="py-2 text-right text-cloud/60">
                      {datasetInfo.missingValues[i].missing}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Cleaning notes */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass col-span-1 rounded-2xl p-7 lg:col-span-1"
        >
          <h3 className="mb-4 font-display text-lg font-semibold">Cleaning Strategy</h3>
          <ul className="space-y-3 text-sm text-cloud/75">
            {datasetInfo.cleaningNotes.map((note, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                {note}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Numeric describe table */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass mt-6 overflow-x-auto rounded-2xl p-7"
      >
        <h3 className="mb-4 font-display text-lg font-semibold">Numerical Summary — df.describe()</h3>
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="text-cloud/50">
            <tr>
              <th className="py-2 pr-6 font-medium">Statistic</th>
              <th className="py-2 pr-6 font-medium">duration</th>
              <th className="py-2 pr-6 font-medium">days_left</th>
              <th className="py-2 font-medium">price</th>
            </tr>
          </thead>
          <tbody>
            {datasetInfo.numericDescribe.map((row) => (
              <tr key={row.stat} className="border-t border-white/10">
                <td className="py-2 pr-6 font-mono text-xs uppercase text-gold-500">{row.stat}</td>
                <td className="py-2 pr-6 font-mono text-cloud/90">{row.duration}</td>
                <td className="py-2 pr-6 font-mono text-cloud/90">{row.days_left}</td>
                <td className="py-2 font-mono text-cloud/90">₹{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Categorical unique values */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {datasetInfo.categoricalUniqueValues.map((cat) => (
          <div key={cat.column} className="glass rounded-2xl p-6">
            <p className="mb-3 font-mono text-xs font-semibold uppercase text-sky-400">{cat.column}</p>
            <div className="flex flex-wrap gap-1.5">
              {cat.values.map((v) => (
                <span
                  key={v}
                  className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-cloud/80 ring-1 ring-white/10"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </Section>
  );
}
