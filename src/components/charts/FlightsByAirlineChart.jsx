import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
  Cell,
} from "recharts";
import { flightsByAirline } from "../../data/notebookData";

const COLORS = ["#0A2342", "#153B6E", "#2389D6", "#3FA9F5", "#63BAF7", "#D4AF37"];

export default function FlightsByAirlineChart() {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={flightsByAirline} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E7ECF2" />
        <XAxis
          dataKey="airline"
          tick={{ fontSize: 12, fill: "#0A2342" }}
          axisLine={{ stroke: "#E7ECF2" }}
          tickLine={false}
        />
        <YAxis tick={{ fontSize: 12, fill: "#0A2342" }} axisLine={false} tickLine={false} />
        <Tooltip
          cursor={{ fill: "rgba(63,169,245,0.08)" }}
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #E7ECF2",
            fontSize: 13,
          }}
          formatter={(value) => [value.toLocaleString("en-IN"), "Flights"]}
        />
        <Bar dataKey="flights" radius={[8, 8, 0, 0]} maxBarSize={62}>
          <LabelList
            dataKey="flights"
            position="top"
            formatter={(v) => v.toLocaleString("en-IN")}
            style={{ fontSize: 11, fill: "#0A2342", fontWeight: 600 }}
          />
          {flightsByAirline.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
