import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Renkler from "./pages/Renkler";
import TumRenkler from "./pages/TumRenkler";
import Urunler from "./pages/Urunler";
import Tavsiyeler from "./pages/Tavsiyeler";
import TavsiyeDetay from "./pages/TavsiyeDetay";
import Kampanya from "./pages/Kampanya";
import Hakkimizda from "./pages/Hakkimizda";
import Iletisim from "./pages/Iletisim";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/renkler" element={<Renkler />} />
        <Route path="/tum-renkler" element={<TumRenkler />} />
        <Route path="/urunler" element={<Urunler />} />
        <Route path="/tavsiyeler" element={<Tavsiyeler />} />
        <Route path="/tavsiyeler/:slug" element={<TavsiyeDetay />} />
        <Route path="/kampanya" element={<Kampanya />} />
        <Route path="/hakkimizda" element={<Hakkimizda />} />
        <Route path="/iletisim" element={<Iletisim />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;