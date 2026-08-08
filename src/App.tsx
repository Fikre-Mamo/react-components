import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import HeroSection from "./components/HeroSection";


export function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <HeroSection />
        <Routes>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
