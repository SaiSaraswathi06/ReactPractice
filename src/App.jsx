import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import PerformanceChart from "./PerformanceChart"; // Importing the new chart component

function App() {
  return (
    <>
      <Router>
        {/* Optional Routing Setup (can expand later) */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/performance" element={<PerformanceChart />} />
        </Routes>
      </Router>

      {/* You can also render both directly if you want them on same page */}
      <div style={{ padding: "20px" }}>
        <Dashboard />
        <PerformanceChart />
      </div>
    </>
  );
}

export default App;
