import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import Italy from "./pages/italy.jsx";
import Portraits from "./pages/portraits.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/italy" element={<Italy />} />
        <Route path="/portraits" element={<Portraits />} />
      </Routes>
    </BrowserRouter>
  );
}