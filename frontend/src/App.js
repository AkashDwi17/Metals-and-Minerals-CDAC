import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import GlossaryPage from "./pages/GlossaryPage";
import FaqPage from "./pages/FaqPage";
import AboutPage from "./pages/About";

import Yantra from "./pages/yentra/Yantra";
import Puta from "./pages/puta/Puta";
import Musha from "./pages/musha/Musha";
import Koshthi from "./pages/koshthi/Koshthi";
import Drugs from "./pages/drugs/Drugs";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="glossary" element={<GlossaryPage />} />
          <Route path="faqs" element={<FaqPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="yantra" element={<Yantra />} />
          <Route path="puta" element={<Puta />} />
          <Route path="musha" element={<Musha />} />
          <Route path="koshthi" element={<Koshthi />} />
          <Route path="drugs" element={<Drugs />} />

        </Route>

      </Routes>
    </Router>
  );
}

export default App;
