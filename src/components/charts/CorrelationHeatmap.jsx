import { correlationMatrix } from "../../data/notebookData";

function colorFor(value) {
  // coolwarm-like: negative -> blue, positive -> red
  const t = (value + 1) / 2; // 0..1
  const neg = [61, 90, 191]; // blue
  const pos = [178, 24, 43]; // red
  const rgb = neg.map((n, i) => Math.round(n + (pos[i] - n) * t));
  return `rgb(${rgb.join(",")})`;
}

export default function CorrelationHeatmap() {
  const { labels, matrix } = correlationMatrix;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[420px] border-separate" style={{ borderSpacing: 3 }}>
        <thead>
          <tr>
            <th className="w-24"></th>
            {labels.map((l) => (
              <th key={l} className="pb-2 text-center text-[11px] font-medium text-navy-900/60">
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((rowLabel, i) => (
            <tr key={rowLabel}>
              <td className="pr-2 text-right text-[11px] font-medium text-navy-900/60">{rowLabel}</td>
              {labels.map((colLabel, j) => {
                const v = matrix[i][j];
                return (
                  <td key={colLabel} className="p-0">
                    <div
                      className="flex h-16 w-full items-center justify-center rounded-md text-xs font-semibold text-white transition-transform hover:z-10 hover:scale-110"
                      style={{ backgroundColor: colorFor(v) }}
                    >
                      {v.toFixed(2)}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
