import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header/Header.jsx";

// import HomePage from "../pages/HomePage";
// import SearchPage from "./pages/SearchPage";
// import GlossaryPage from "./pages/GlossaryPage";
// import FaqPage from "./pages/FaqPage";
// import AboutPage from "./pages/AboutPage";


import Yantra from "../src/pages/Yentra.js";
import Puta from "../src/pages/Puta.js";
import Musha from "../src/pages/Musha.js";
import Koshthi from "../src/pages/Koshthi.js";
import Drugs from "../src/pages/Drugs";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Header />} />

        {/* Top menu routes */}
        {/* <Route path="/home" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/faqs" element={<FaqPage />} />
        <Route path="/about" element={<AboutPage />} /> */}

        {/* Icon routes */}
        <Route path="/yantra" element={<Yantra />} />
        <Route path="/puta" element={<Puta />} />
        <Route path="/musha" element={<Musha />} />
        <Route path="/koshthi" element={<Koshthi />} />
        <Route path="/drugs" element={<Drugs />} />
      </Routes>
    </Router>
  );
}

export default App;
