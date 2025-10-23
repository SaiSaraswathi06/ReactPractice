// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Dashboard from "./Dashboard";
// import PerformanceChart from "./PerformanceChart"; // Importing the new chart component

// function App() {
//   return (
//     <>
//       <Router>
//         {/* Optional Routing Setup (can expand later) */}
//         <Routes>
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/performance" element={<PerformanceChart />} />
//         </Routes>
//       </Router>

//       {/* You can also render both directly if you want them on same page */}
//       <div style={{ padding: "20px" }}>
//         <Dashboard />
//         <PerformanceChart />
//       </div>
//     </>
//   );
// }

// export default App;
import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import HeaderComponent from "./HeaderComponent";
// import AddData from "./AddData";
// import ViewData from "./ViewData";
// import { ProductProvider } from "./ProductContext";
// import ViewDetails from "./ViewDetails";
// import Counter from "./CountUp";
// import Tilt from "./Tilt";
// import Toast from "./Toast";
// import Spinner from "./Spinner";
// import Confit from "./Confit";
import Dashboard from "./Dashboard";
import Dashboard1 from "./Dashboard1";
import Dashboard2 from "./Dashboard2";
import Dashboard3 from "./Dashboard3";
import Dashboard4 from "./Dashboard4";
// import Header from "./header";
import Header from "./Header";
import './App.css'

const App = () => {
  return (
    // Uncomment this part when you want routing
    // <Router>
    //   <ProductProvider>
        
    //     <Routes>
    //       <Route path="/" element={<HeaderComponent />} />
    //       <Route path="/adddata" element={<AddData />} />
    //       <Route path="/viewdata" element={<ViewData />} />
    //       <Route path="/viewdata/:id" element={<ViewDetails />} />
    //     </Routes>
    //   </ProductProvider>
    // </Router>

    // For now, just showing your Counter
    // <Counter />  
    // <Tilt />
    // <Toast />
    // <Spinner />
    // <Confit />
    <>
    <Header />
    <div className="Parent">
      <div className="child1"><Dashboard /></div>
      <div className="child2"><Dashboard1 /></div>  
      <div className="child3"><Dashboard2 /></div> 
      <div className="child4"><Dashboard3 /></div> 
      <div className="child5"><Dashboard4 /></div> 
    </div>
    </>
    
  );
};

export default App;
