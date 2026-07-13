import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectOverview from "./components/ProjectOverview";
import DatasetInfoSection from "./components/DatasetInfoSection";
import AnalysisSection from "./components/AnalysisSection";
import Visualizations from "./components/Visualizations";
import KeyFindings from "./components/KeyFindings";
import Conclusion from "./components/Conclusion";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-mist font-body">
      <Navbar />
      <Hero />
      <ProjectOverview />
      <DatasetInfoSection />
      <AnalysisSection />
      <Visualizations />
      <KeyFindings />
      <Conclusion />
      <Footer />
    </div>
  );
}
