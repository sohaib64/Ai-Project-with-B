import React, { useState } from "react";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx"; // import the footer
import HomePage from "./pages/home.jsx";
import PredictPricePage from "./pages/predictPrice.jsx";
import MarketAnalysisPage from "./pages/marketAnalysis.jsx";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "predict-price":
        return <PredictPricePage />;
      case "market-analysis":
        return <MarketAnalysisPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar setCurrentPage={setCurrentPage} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer /> {/* Add footer here */}
    </div>
  );
};

export default App;
