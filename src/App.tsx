import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectSection from "./components/ProjectSection";


export function App() {
  return (
    <div className="text-neutral-700">
      <BrowserRouter>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <Routes>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
