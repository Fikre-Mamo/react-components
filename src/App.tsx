import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";


export function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
