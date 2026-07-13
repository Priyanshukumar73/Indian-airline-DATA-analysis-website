import { useState } from "react";
import { routeAvgPrice } from "../../data/notebookData";

function colorFor(value, min, max) {
  if (value === null) return "transparent";
  const t = (value - min) / (max - min);
  // interpolate light yellow -> deep blue (YlGnBu-ish)
  const start = [255, 255, 217];
  const end = [8, 64, 129];
  const rgb = start.map((s, i) => Math.round(s + (end[i] - s) * t));
  return `rgb(${rgb.join(",")})`;
}

export default function RouteHeatmap() {
  const { cities, matrix } = routeAvgPrice;
  const [hovered, setHovered] = useState(null);

  const values = cities.flatMap((r) => cities.map((c) => matrix[r][c])).filter((v) => v !== null);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-[560px] border-separate" style={{ borderSpacing: 3 }}>
        <thead>
          <tr>
            <th className="w-24"></th>
            {cities.map((c) => (
              <th key={c} className="pb-2 text-center text-[11px] font-medium text-navy-900/60">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cities.map((src) => (
            <tr key={src}>
              <td className="pr-2 text-right text-[11px] font-medium text-navy-900/60">{src}</td>
              {cities.map((dst) => {
                const v = matrix[src][dst];
                const key = `${src}-${dst}`;
                return (
                  <td key={dst} className="p-0">
                    <div
                      onMouseEnter={() => v !== null && setHovered({ src, dst, v })}
                      onMouseLeave={() => setHovered(null)}
                      className="flex h-14 w-full items-center justify-center rounded-md text-[11px] font-semibold transition-transform hover:z-10 hover:scale-110"
                      style={{
                        backgroundColor: colorFor(v, min, max),
                        color: v !== null && (v - min) / (max - min) > 0.55 ? "#fff" : "#0A2342",
                        cursor: v !== null ? "pointer" : "default",
                      }}
                    >
                      {v !== null ? Math.round(v).toLocaleString("en-IN") : ""}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center justify-between text-xs text-navy-900/50">
        <span>
          {hovered
            ? `${hovered.src} → ${hovered.dst}: ₹${Math.round(hovered.v).toLocaleString("en-IN")} avg`
            : "Hover a cell to inspect a route"}
        </span>
        <span className="flex items-center gap-2">
          Low
          <span className="h-2.5 w-24 rounded-full bg-gradient-to-r from-[#ffffd9] to-[#084081]" />
          High
        </span>
      </div>
    </div>
  );
}
