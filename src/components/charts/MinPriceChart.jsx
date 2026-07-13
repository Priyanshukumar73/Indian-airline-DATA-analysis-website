import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from "recharts";
import { priceByAirlineClass } from "../../data/notebookData";

const AIRLINES = ["AirAsia", "Air_India", "GO_FIRST", "Indigo", "SpiceJet", "Vistara"];

function buildPivot(field) {
  return AIRLINES.map((airline) => {
    const economy = priceByAirlineClass.find((p) => p.airline === airline && p.class === "Economy");
    const business = priceByAirlineClass.find((p) => p.airline === airline && p.class === "Business");
    return {
      airline,
      Economy: economy ? economy[field] : 0,
      Business: business ? business[field] : 0,
    };
  });
}

export default function MinPriceChart() {
  const data = buildPivot("min");
  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7ECF2" />
        <XAxis dataKey="airline" tick={{ fontSize: 12, fill: "#0A2342" }} axisLine={{ stroke: "#E7ECF2" }} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: "#0A2342" }} axisLine={false} tickLine={false} />
        <Tooltip
          cursor={{ fill: "rgba(63,169,245,0.08)" }}
          contentStyle={{ borderRadius: 12, border: "1px solid #E7ECF2", fontSize: 13 }}
          formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, ""]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="Economy" fill="#3FA9F5" radius={[6, 6, 0, 0]} maxBarSize={34}>
          <LabelList dataKey="Economy" position="top" style={{ fontSize: 10, fill: "#0A2342" }} formatter={(v) => (v ? v : "")} />
        </Bar>
        <Bar dataKey="Business" fill="#D4AF37" radius={[6, 6, 0, 0]} maxBarSize={34}>
          <LabelList dataKey="Business" position="top" style={{ fontSize: 10, fill: "#0A2342" }} formatter={(v) => (v ? v : "")} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
