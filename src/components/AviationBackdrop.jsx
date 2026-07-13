// Subtle decorative aviation background: radar grid + drifting plane silhouette + clouds.
export default function AviationBackdrop({ variant = "dark" }) {
  const isDark = variant === "dark";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* radar grid */}
      <div
        className={`absolute inset-0 bg-radar-grid opacity-40 ${
          isDark ? "" : "opacity-20"
        }`}
        style={{ backgroundSize: "48px 48px" }}
      />

      {/* radar sweep glow */}
      <div
        className={`absolute -top-1/3 left-1/2 h-[140%] w-[140%] -translate-x-1/2 rounded-full blur-3xl ${
          isDark ? "bg-sky-500/10" : "bg-sky-500/10"
        }`}
      />

      {/* drifting plane silhouette */}
      <svg
        className="absolute top-16 -left-20 h-10 w-10 animate-driftSlow opacity-20"
        viewBox="0 0 64 64"
        fill={isDark ? "#3FA9F5" : "#0A2342"}
      >
        <path d="M62 34.5c0 1.4-1.1 2.5-2.5 2.5H40l-9 14h-5l4-14H15l-5 6H4l3-8-3-8h6l5 6h15l-4-14h5l9 14h19.5c1.4 0 2.5 1.1 2.5 2.5z" />
      </svg>

      {/* cloud silhouettes */}
      <svg
        className="absolute bottom-10 right-[-4rem] h-24 w-64 opacity-10 animate-float"
        viewBox="0 0 200 100"
        fill={isDark ? "#FFFFFF" : "#0A2342"}
      >
        <ellipse cx="60" cy="60" rx="50" ry="28" />
        <ellipse cx="110" cy="45" rx="40" ry="24" />
        <ellipse cx="150" cy="65" rx="35" ry="20" />
      </svg>
      <svg
        className="absolute top-1/3 left-1/4 h-16 w-44 opacity-[0.07] animate-float"
        style={{ animationDelay: "1.5s" }}
        viewBox="0 0 200 100"
        fill={isDark ? "#FFFFFF" : "#0A2342"}
      >
        <ellipse cx="60" cy="60" rx="50" ry="28" />
        <ellipse cx="110" cy="45" rx="40" ry="24" />
      </svg>
    </div>
  );
}
