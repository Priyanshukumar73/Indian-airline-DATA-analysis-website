import useCountUp from "../hooks/useCountUp";

export default function KpiCounter({ label, value, suffix = "" }) {
  const [ref, animated] = useCountUp(value);
  return (
    <div
      ref={ref}
      className="glass-light rounded-2xl border border-white/60 px-6 py-7 text-center shadow-sm transition-transform hover:-translate-y-1 hover:shadow-glass"
    >
      <p className="font-mono font-display text-3xl font-bold text-navy-900 sm:text-4xl">
        {animated.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="mt-2 text-sm font-medium text-navy-700/70">{label}</p>
    </div>
  );
}
