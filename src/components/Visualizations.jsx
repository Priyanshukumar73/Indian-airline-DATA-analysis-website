import Section from "./Section";
import ChartCard from "./ChartCard";
import FlightsByAirlineChart from "./charts/FlightsByAirlineChart";
import MinPriceChart from "./charts/MinPriceChart";
import AvgPriceByBrandClassChart from "./charts/AvgPriceByBrandClassChart";
import RouteHeatmap from "./charts/RouteHeatmap";
import CorrelationHeatmap from "./charts/CorrelationHeatmap";
import NotebookChartImage from "./charts/NotebookChartImage";
import bookingTimeImg from "../assets/booking-time-analysis.png";
import timeOfDayImg from "../assets/price-vs-time-of-day.png";

export default function Visualizations() {
  return (
    <Section
      id="visualizations"
      eyebrow="Visualizations"
      title="Every chart from the notebook, rebuilt"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard
          title="Number of Flights Operated by Each Airline"
          description="Countplot of total flight records per airline (Cell 22)."
        >
          <FlightsByAirlineChart />
        </ChartCard>

        <ChartCard
          title="Minimum Ticket Price of Airline"
          description="Minimum fare per airline, split by Economy / Business class (Cell 26)."
        >
          <MinPriceChart />
        </ChartCard>

        <ChartCard
          title="Booking Time Analysis: Ticket Price vs Days Left"
          description="Line plot of ticket price against days left before departure (Cell 29). Shown as the original notebook figure."
          wide
        >
          <NotebookChartImage
            src={bookingTimeImg}
            alt="Booking time analysis: ticket price vs days left"
          />
        </ChartCard>

        <ChartCard
          title="Price vs Time of Day (Departure & Arrival)"
          description="Boxplots of price across departure/arrival time slots for Economy and Business class (Cell 33). Shown as the original notebook figure."
          wide
        >
          <NotebookChartImage
            src={timeOfDayImg}
            alt="Economy and Business price vs departure and arrival time boxplots"
          />
        </ChartCard>

        <ChartCard
          title="Average Flight Price: Source vs Destination City"
          description="Heatmap of the average price pivot table across every source-destination city pair (Cell 38)."
          wide
        >
          <RouteHeatmap />
        </ChartCard>

        <ChartCard
          title="Correlation Matrix"
          description="Correlation heatmap across stops, duration, days_left and price (Cell 41)."
        >
          <CorrelationHeatmap />
        </ChartCard>

        <ChartCard
          title="Average Ticket Price: Airline Brand vs Flight Class"
          description="Average price per airline brand, split by Economy / Business class (Cell 44)."
        >
          <AvgPriceByBrandClassChart />
        </ChartCard>
      </div>
    </Section>
  );
}
