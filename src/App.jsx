import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DockNavigation from "./components/DockNavigation";
import Home from "./pages/Home";
import Teams from "./pages/Teams";
import Career from "./pages/Career";
import About from "./pages/About";
import BackgroundMusic from "./components/BackgroundMusic";
import TargetCursor from './components/TargetCursor';
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />

        <BackgroundMusic />
        <TargetCursor
          spinDuration={2}
          hideDefaultCursor={true}
          parallaxOn={true}
        />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/career" element={<Career />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <DockNavigation />

        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;
