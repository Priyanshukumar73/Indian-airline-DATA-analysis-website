// ============================================================================
// All data on this page is extracted directly from the source Jupyter Notebook
// (Airline.ipynb). No figures, findings, or statistics have been invented.
// ============================================================================

export const projectOverview = {
  title: "Indian Airlines Pricing Analysis",
  problemStatement:
    "Understand how ticket prices for Indian domestic flights behave across airlines, flight classes, booking windows, time of day and routes, using exploratory data analysis.",
  objective:
    "Perform Exploratory Data Analysis (EDA) on an Indian airline ticket dataset to uncover pricing patterns across airlines, classes, booking time, time of day, and source/destination routes.",
  datasetDescription:
    "Indian Airlines.csv — a dataset of Indian domestic flight ticket records containing airline, route, timing, class, duration, days left before departure, and price information.",
  rows: 300153,
  columns: 12,
  featuresUsed: [
    "airline",
    "flight",
    "source_city",
    "departure_time",
    "stops",
    "arrival_time",
    "destination_city",
    "class",
    "duration",
    "days_left",
    "price",
  ],
};

export const datasetInfo = {
  shape: { rows: 300153, columns: 12 },
  columns: [
    "Unnamed: 0",
    "airline",
    "flight",
    "source_city",
    "departure_time",
    "stops",
    "arrival_time",
    "destination_city",
    "class",
    "duration",
    "days_left",
    "price",
  ],
  dtypes: [
    { column: "Unnamed: 0", dtype: "int64" },
    { column: "airline", dtype: "object" },
    { column: "flight", dtype: "object" },
    { column: "source_city", dtype: "object" },
    { column: "departure_time", dtype: "object" },
    { column: "stops", dtype: "object" },
    { column: "arrival_time", dtype: "object" },
    { column: "destination_city", dtype: "object" },
    { column: "class", dtype: "object" },
    { column: "duration", dtype: "float64" },
    { column: "days_left", dtype: "int64" },
    { column: "price", dtype: "int64" },
  ],
  missingValues: [
    { column: "Unnamed: 0", missing: 0 },
    { column: "airline", missing: 0 },
    { column: "flight", missing: 0 },
    { column: "source_city", missing: 0 },
    { column: "departure_time", missing: 0 },
    { column: "stops", missing: 0 },
    { column: "arrival_time", missing: 0 },
    { column: "destination_city", missing: 0 },
    { column: "class", missing: 0 },
    { column: "duration", missing: 0 },
    { column: "days_left", missing: 0 },
    { column: "price", missing: 0 },
  ],
  duplicateRows: 0,
  categoricalUniqueValues: [
    { column: "AIRLINE", values: ["SpiceJet", "AirAsia", "Vistara", "GO_FIRST", "Indigo", "Air_India"] },
    { column: "SOURCE_CITY", values: ["Delhi", "Mumbai", "Bangalore", "Kolkata", "Hyderabad", "Chennai"] },
    { column: "DEPARTURE_TIME", values: ["Evening", "Early_Morning", "Morning", "Afternoon", "Night", "Late_Night"] },
    { column: "STOPS", values: ["zero", "one", "two_or_more"] },
    { column: "ARRIVAL_TIME", values: ["Night", "Morning", "Early_Morning", "Afternoon", "Evening", "Late_Night"] },
    { column: "DESTINATION_CITY", values: ["Mumbai", "Bangalore", "Kolkata", "Hyderabad", "Chennai", "Delhi"] },
    { column: "CLASS", values: ["Economy", "Business"] },
  ],
  numericDescribe: [
    { stat: "count", duration: "300153", days_left: "300153", price: "300153" },
    { stat: "mean", duration: "12.22", days_left: "26.00", price: "20889.66" },
    { stat: "std", duration: "7.19", days_left: "13.56", price: "22697.77" },
    { stat: "min", duration: "0.83", days_left: "1", price: "1105" },
    { stat: "25%", duration: "6.83", days_left: "15", price: "4783" },
    { stat: "50%", duration: "11.25", days_left: "26", price: "7425" },
    { stat: "75%", duration: "16.17", days_left: "38", price: "42521" },
    { stat: "max", duration: "49.83", days_left: "49", price: "123071" },
  ],
  cleaningNotes: [
    "There are NO missing values in the dataset.",
    "There are zero duplicate rows in the dataset.",
    "The dataset contains 300,153 rows and 12 columns.",
    "Airline, Source_City, Departure_Time, Arrival_Time, Destination_City each have 6 unique values.",
    "Class has 2 unique values (Economy, Business).",
    "Column 'Unnamed: 0' was dropped — it has no analytical value.",
    "The 'stops' column was mapped from text ('zero','one','two_or_more') to numeric (0, 1, 2) and converted to integer dtype.",
  ],
};

// Cell 22 — countplot: number of flights operated by each airline
export const flightsByAirline = [
  { airline: "Vistara", flights: 127859 },
  { airline: "Air_India", flights: 80892 },
  { airline: "Indigo", flights: 43120 },
  { airline: "GO_FIRST", flights: 23173 },
  { airline: "AirAsia", flights: 16098 },
  { airline: "SpiceJet", flights: 9011 },
];

// Cell 25 — groupby(['airline','class'])['price'].agg(['min','max','mean'])
export const priceByAirlineClass = [
  { airline: "AirAsia", class: "Economy", min: 1105, max: 31917, mean: 4091.07 },
  { airline: "Air_India", class: "Business", min: 12000, max: 90970, mean: 47131.04 },
  { airline: "Air_India", class: "Economy", min: 1526, max: 42349, mean: 7313.68 },
  { airline: "GO_FIRST", class: "Economy", min: 1105, max: 32803, mean: 5652.01 },
  { airline: "Indigo", class: "Economy", min: 1105, max: 31952, mean: 5324.22 },
  { airline: "SpiceJet", class: "Economy", min: 1106, max: 34158, mean: 6179.28 },
  { airline: "Vistara", class: "Business", min: 17604, max: 123071, mean: 55477.03 },
  { airline: "Vistara", class: "Economy", min: 1714, max: 37646, mean: 7806.94 },
];

// Cell 37 — pivot_table(values='price', index='source_city', columns='destination_city', aggfunc='mean')
export const routeAvgPrice = {
  cities: ["Bangalore", "Chennai", "Delhi", "Hyderabad", "Kolkata", "Mumbai"],
  matrix: {
    Bangalore: { Bangalore: null, Chennai: 23321.85, Delhi: 17723.31, Hyderabad: 21226.12, Kolkata: 23500.06, Mumbai: 23128.62 },
    Chennai: { Bangalore: 25081.85, Chennai: null, Delhi: 18981.86, Hyderabad: 21591.35, Kolkata: 22669.93, Mumbai: 22765.85 },
    Delhi: { Bangalore: 17880.22, Chennai: 19369.88, Delhi: null, Hyderabad: 17347.29, Kolkata: 20566.41, Mumbai: 19355.83 },
    Hyderabad: { Bangalore: 21347.18, Chennai: 21848.07, Delhi: 17243.95, Hyderabad: null, Kolkata: 20823.89, Mumbai: 20080.87 },
    Kolkata: { Bangalore: 22744.81, Chennai: 23660.36, Delhi: 19422.35, Hyderabad: 21500.01, Kolkata: null, Mumbai: 22078.88 },
    Mumbai: { Bangalore: 23147.87, Chennai: 22781.90, Delhi: 18725.32, Hyderabad: 21004.05, Kolkata: 22379.15, Mumbai: null },
  },
};

// Cell 41 — correlation matrix of numerical_df (stops, duration, days_left, price)
export const correlationMatrix = {
  labels: ["stops", "duration", "days_left", "price"],
  matrix: [
    [1.00, 0.47, -0.01, 0.12],
    [0.47, 1.00, -0.04, 0.20],
    [-0.01, -0.04, 1.00, -0.09],
    [0.12, 0.20, -0.09, 1.00],
  ],
};

export const analysisSections = [
  {
    id: "airline-flights",
    number: "01",
    title: "Airline Flight Volume",
    question: "What are the number of flights operated by each airline?",
    summary:
      "Counted total flight records per airline to see which carriers dominate the dataset.",
  },
  {
    id: "ticket-pricing",
    number: "02",
    title: "Cheapest & Highest Rate Tickets",
    question: "Which airline provides the cheapest and highest rate tickets?",
    summary:
      "Grouped price by airline and class to find minimum, maximum and mean fares for each carrier.",
  },
  {
    id: "booking-time",
    number: "03",
    title: "Booking Time Analysis",
    question: "How does ticket price change with days left before departure?",
    summary:
      "Plotted ticket price against days left before departure to study last-minute pricing behaviour.",
  },
  {
    id: "time-of-day",
    number: "04",
    title: "Time of Day Analysis",
    question: "How does price vary with departure/arrival time, by class?",
    summary:
      "Compared price distributions across departure and arrival time slots for Economy and Business class.",
  },
  {
    id: "route-analysis",
    number: "05",
    title: "Route Analysis",
    question: "What is the average flight price from source to destination city?",
    summary:
      "Built a pivot table and heatmap of average price for every source-to-destination city pair.",
  },
  {
    id: "correlation",
    number: "06",
    title: "Correlation Analysis",
    question: "How do the numerical variables relate to one another?",
    summary:
      "Computed the correlation matrix across stops, duration, days_left and price.",
  },
  {
    id: "brand-vs-class",
    number: "07",
    title: "Airline Brand vs Flight Class",
    question: "How does average ticket price vary by airline brand and class?",
    summary:
      "Compared average ticket price across airline brand, split by Economy and Business class.",
  },
];

export const keyFindings = [
  {
    icon: "TrendingUp",
    title: "Vistara Leads Flight Volume",
    text: "Vistara operates the highest number of flights in this dataset, while SpiceJet operates the lowest. The dataset is highly dominated by Vistara and Air India.",
  },
  {
    icon: "IndianRupee",
    title: "Budget Airlines Share a Price Floor",
    text: "AirAsia, GO FIRST, Indigo, and SpiceJet have the lowest entry price for Economy class, all starting almost equally around ₹1,105. Vistara and Air India have a slightly more expensive entry point.",
  },
  {
    icon: "Crown",
    title: "Air India is the Cheaper Business Option",
    text: "AirAsia does not operate Business class flights in this dataset. Between the premium airlines, Air India offers the cheapest Business class ticket (₹12,000) compared to Vistara (₹17,604).",
  },
  {
    icon: "Clock3",
    title: "Last-Minute Bookings Cost More",
    text: "Booking a ticket immediately (0 to 5 days before departure) results in the highest prices due to last-minute surge pricing. Booking at least 15–20 days in advance offers significantly cheaper, more stable prices.",
  },
  {
    icon: "Moon",
    title: "Late Night is the Cheapest Time Slot",
    text: "The 'Late_Night' time slot consistently offers the lowest median ticket prices for both departure and arrival, across all classes.",
  },
  {
    icon: "Sun",
    title: "Morning & Evening Command a Premium",
    text: "'Morning' and 'Evening' flights are the most expensive. The large number of outliers indicates high demand and willingness to pay premium prices during these times.",
  },
  {
    icon: "Layers",
    title: "A Massive Class Price Gap",
    text: "Business class base prices (starting around ₹40,000) are drastically higher than even the peak Economy tickets.",
  },
  {
    icon: "Map",
    title: "Chennai Routes Command Premium Prices",
    text: "The route from Chennai to Bangalore shows the highest average ticket price, and flights originating from Chennai generally trend toward higher average prices.",
  },
  {
    icon: "MapPin",
    title: "Delhi is a Budget-Friendly Hub",
    text: "Delhi appears to be a cheaper hub for outbound flights. Routes like Delhi to Hyderabad and Delhi to Bangalore record the lowest average prices in the dataset.",
  },
  {
    icon: "GitCompareArrows",
    title: "Duration & Stops are Strongly Linked",
    text: "Duration and stops show the strongest correlation (0.47) in the numerical data — flights with more stops naturally take more time.",
  },
  {
    icon: "LineChart",
    title: "Numerical Variables Weakly Predict Price",
    text: "Price & Duration show a weak positive correlation (0.20); Price & Days Left show a weak negative correlation (-0.09). The low correlation scores indicate numerical variables alone don't strongly dictate ticket cost — the real drivers are likely categorical variables like Flight Class and Airline Brand.",
  },
  {
    icon: "Briefcase",
    title: "Business Class is a Two-Airline Market",
    text: "Only Vistara and Air India operate Business class flights. The other airlines (SpiceJet, AirAsia, GO_FIRST, Indigo) operate purely as Economy-class carriers.",
  },
  {
    icon: "Wallet",
    title: "AirAsia is the Budget Economy Leader",
    text: "Looking strictly at Economy class, AirAsia appears to be the most budget-friendly option on average, whereas Vistara and Air India maintain a slightly higher premium even in Economy.",
  },
];

export const conclusion = {
  heading: "Overall Conclusion: Indian Airlines Pricing Analysis",
  intro:
    "Based on our exploratory data analysis of the flight pricing dataset, we can draw several key conclusions about the Indian aviation market:",
  points: [
    {
      title: "Clear Market Segmentation",
      text: "The market is sharply divided between low-cost carriers (LCCs) and full-service carriers. Airlines like SpiceJet, AirAsia, GO_FIRST, and Indigo cater exclusively to the economy segment, focusing on volume and affordability.",
    },
    {
      title: "The Premium Monopoly",
      text: "Vistara and Air India are the sole providers of Business class flights in this dataset. They dominate the premium travel sector, which commands a massive price jump (averaging over ₹30,000).",
    },
    {
      title: "Best for Budget Travelers",
      text: "For highly cost-conscious passengers, AirAsia stands out as the most budget-friendly option in the Economy class.",
    },
    {
      title: "Brand Premium",
      text: "Full-service airlines rely on their brand value. Even when looking strictly at Economy class tickets, Vistara and Air India maintain slightly higher average prices than their low-cost competitors.",
    },
  ],
  finalTakeaway:
    "The pricing strategy of Indian airlines is heavily dictated by flight class and airline type. Passengers seeking luxury have limited, expensive options (Vistara/Air India), while economy travelers benefit from a highly competitive, budget-driven market led by airlines like AirAsia.",
};

export const kpis = [
  { label: "Total Records", value: 300153, suffix: "" },
  { label: "Columns", value: 12, suffix: "" },
  { label: "Airlines Covered", value: 6, suffix: "" },
  { label: "Cities Covered", value: 6, suffix: "" },
  { label: "Missing Values", value: 0, suffix: "" },
  { label: "Duplicate Rows", value: 0, suffix: "" },
];
