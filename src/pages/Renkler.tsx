import { Link } from "react-router-dom";
import { ArrowRight, Palette, Shield, Award, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zahvqaagrq/hero-colors-paint-products.png",
  beige: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaftaaagsq/color-family-beige-room.png",
  green: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaipyaagta/color-family-green-room.png",
  blue: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zba3yaagta/color-family-blue-room.png",
  gray: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6za7hiaagsq/color-family-gray-room.png",
  brown: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbakiaagra/color-family-brown-room.png",
  purple: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbaeaaagsa/color-family-purple-room.png",
  consultant: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbu5yaagra/expert-consultant-portrait.png",
};

const colorFamilies = [
  { name: "Bejler", count: 48, image: IMAGES.beige, color: "#d4b896" },
  { name: "Yeşiller", count: 36, image: IMAGES.green, color: "#7a9e7e" },
  { name: "Maviler", count: 42, image: IMAGES.blue, color: "#7ba3c9" },
  { name: "Griler", count: 54, image: IMAGES.gray, color: "#9e9e9e" },
  { name: "Kahverengiler", count: 30, image: IMAGES.brown, color: "#8b6914" },
  { name: "Morlar", count: 24, image: IMAGES.purple, color: "#9b72b0" },
];

const popularColors = [
  { name: "Dingin Kum", code: "P-1150", color: "#d4c5a9" },
  { name: "Sis Grisi", code: "P-1495", color: "#b8b8b8" },
  { name: "Kuzey Yeli", code: "P-1760", color: "#a8c4d4" },
  { name: "Zeytin Dalı", code: "P-1935", color: "#8b9e6b" },
  { name: "Taş Beji", code: "P-1205", color: "#c9b896" },
  { name: "Gök Mavisi", code: "P-1850", color: "#6b9ec9" },
];

export default function Renkler() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Samsun Boya Renk Kataloğu | İç Cephe ve Dış Cephe Boya Renkleri"
        description="Samsun'da binlerce boya rengi seçeneği. İç cephe, dış cephe ve dekoratif boya renk aileleri. Ücretsiz renk danışmanlığı hizmeti ile hayalinizdeki renkleri keşfedin."
        keywords="samsun boya renkleri, iç cephe boya renkleri, dış cephe boya renkleri, dekoratif boya renkleri, polisan renk kataloğu, samsun renk danışmanlığı"
        canonical="https://samsunboya.com/renkler"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Renkler" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
              Hayalinizdeki renkler{" "}
              <span className="text-[#ff2020]">burada.</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Binlerce renk seçeneği ile mekanlarınızı güzelleştirin. Uzman renk danışmanlığımızdan yararlanın.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { icon: Palette, text: "Binlerce Renk Seçeneği" },
                { icon: Shield, text: "Renk Garantisi" },
                { icon: Heart, text: "Uzman Renk Danışmanlığı" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                  <item.icon size={16} className="text-[#ff2020]" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* Color Families */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Renk Aileleri</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {colorFamilies.map((family) => (
              <div
                key={family.name}
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer"
              >
                <img
                  src={family.image}
                  alt={family.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold">{family.name}</h3>
                  <p className="text-white/70 text-sm">{family.count} renk</p>
                </div>
                <div
                  className="absolute top-4 right-4 w-8 h-8 rounded-full"
                  style={{ backgroundColor: family.color }}
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/tum-renkler" className="bg-[#050505] text-white px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 hover:bg-[#1a1a1a] transition-all">
              TÜM RENK AİLELERİNİ GÖR <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Colors */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-gray-900">En Çok Tercih Edilen Renkler</h2>
            <Link to="/tum-renkler" className="text-[#ff2020] text-sm font-semibold flex items-center gap-1 hover:underline">
              TÜM RENKLERİ GÖR <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularColors.map((color) => (
              <div key={color.code} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-24" style={{ backgroundColor: color.color }} />
                <div className="p-3">
                  <p className="text-gray-900 text-sm font-semibold">{color.name}</p>
                  <p className="text-gray-500 text-xs">{color.code}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Catalog */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#0b0b0b] rounded-3xl p-8 flex flex-col justify-between min-h-[280px]">
              <div>
                <h3 className="text-white text-xl font-bold mb-2">Katalog</h3>
                <p className="text-white/60 text-sm">Tüm renk koleksiyonlarımızı içeren kataloğumuzu indirin.</p>
              </div>
              <button className="border border-white/20 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 w-fit hover:bg-white/5 transition-all">
                KATALOĞU İNDİR <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Propositions */}
      <section className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Palette, text: "Ücretsiz Renk Danışmanlığı" },
              { icon: Shield, text: "Orijinal Ürün" },
              { icon: Award, text: "Yüksek Kalite" },
              { icon: Heart, text: "Uygun Fiyat" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon size={24} className="text-[#ff2020]" />
                <span className="text-gray-700 text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}