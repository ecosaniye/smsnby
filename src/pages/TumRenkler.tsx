import { Link } from "react-router-dom";
import { Search, Heart, ChevronDown, ChevronUp, ArrowRight, ArrowLeft } from "lucide-react";
import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const allColors = [
  { name: "Dingin Kum", code: "P-1150", color: "#d4c5a9", family: "Bejler" },
  { name: "Sis Grisi", code: "P-1495", color: "#b8b8b8", family: "Griler" },
  { name: "Kuzey Yeli", code: "P-1760", color: "#a8c4d4", family: "Maviler" },
  { name: "Zeytin Dalı", code: "P-1935", color: "#8b9e6b", family: "Yeşiller" },
  { name: "Taş Beji", code: "P-1205", color: "#c9b896", family: "Bejler" },
  { name: "Gök Mavisi", code: "P-1850", color: "#6b9ec9", family: "Maviler" },
  { name: "Kırık Beyaz", code: "P-1105", color: "#f5f0e8", family: "Bejler" },
  { name: "İnci", code: "P-1401", color: "#e8e4dc", family: "Griler" },
  { name: "Buz Mavisi", code: "P-1725", color: "#c4dce8", family: "Maviler" },
  { name: "Adaçayı", code: "P-1920", color: "#a8b89e", family: "Yeşiller" },
  { name: "Krem Beji", code: "P-1210", color: "#e8d8c4", family: "Bejler" },
  { name: "Deniz Esintisi", code: "P-1875", color: "#7baec4", family: "Maviler" },
  { name: "Fildişi", code: "P-1110", color: "#f0e8d8", family: "Bejler" },
  { name: "Açık Gri", code: "P-1410", color: "#d4d4d4", family: "Griler" },
  { name: "Bulut Mavisi", code: "P-1730", color: "#b8d4e8", family: "Maviler" },
  { name: "Çam Yeşili", code: "P-1930", color: "#6b8e6b", family: "Yeşiller" },
  { name: "Bal Köpüğü", code: "P-1220", color: "#e8d0a8", family: "Bejler" },
  { name: "Gece Mavisi", code: "P-1880", color: "#4a7a9e", family: "Maviler" },
  { name: "Keten", code: "P-1122", color: "#d4c8b0", family: "Bejler" },
  { name: "Duman", code: "P-1420", color: "#a8a8a8", family: "Griler" },
  { name: "Çelik Mavi", code: "P-1740", color: "#7a9eb8", family: "Maviler" },
  { name: "Orman Yeşili", code: "P-1940", color: "#4a7a4a", family: "Yeşiller" },
  { name: "Karamel", code: "P-1230", color: "#c4a070", family: "Kahverengiler" },
  { name: "Lacivert", code: "P-1890", color: "#2a4a6b", family: "Maviler" },
  { name: "Bej", code: "P-1130", color: "#c9b896", family: "Bejler" },
  { name: "Kurşuni", code: "P-1430", color: "#8a8a8a", family: "Griler" },
  { name: "Petrol Mavisi", code: "P-1750", color: "#3a6a8a", family: "Maviler" },
  { name: "Haki", code: "P-1950", color: "#8a9e70", family: "Yeşiller" },
  { name: "Toprak", code: "P-1240", color: "#9e7a50", family: "Kahverengiler" },
  { name: "Lavanta", code: "P-1900", color: "#b8a9d4", family: "Morlar" },
  { name: "Antik Beyaz", code: "P-1005", color: "#f5f0e8", family: "Bejler" },
  { name: "Kömür Grisi", code: "P-1520", color: "#5a5a5a", family: "Griler" },
  { name: "Okyanus", code: "P-1880b", color: "#4a8fa8", family: "Maviler" },
  { name: "Terrakota", code: "P-1300", color: "#c87941", family: "Kahverengiler" },
  { name: "Şeftali", code: "P-1080", color: "#e8c4a8", family: "Bejler" },
  { name: "Mint Yeşili", code: "P-1960", color: "#a8d4c4", family: "Yeşiller" },
  { name: "Gül Kurusu", code: "P-2050", color: "#c4868a", family: "Morlar" },
  { name: "Süt Beyazı", code: "P-1010", color: "#faf8f4", family: "Bejler" },
  { name: "Grafit", code: "P-1540", color: "#4a4a4a", family: "Griler" },
  { name: "Turkuaz", code: "P-1770", color: "#5ab8b8", family: "Maviler" },
  { name: "Yosun", code: "P-1945", color: "#7a8e5a", family: "Yeşiller" },
  { name: "Tarçın", code: "P-1310", color: "#a86030", family: "Kahverengiler" },
  { name: "Leylak", code: "P-2020", color: "#c4a8d4", family: "Morlar" },
  { name: "Kumsal", code: "P-1155", color: "#e0d0b0", family: "Bejler" },
  { name: "Platin", code: "P-1450", color: "#c8c8c8", family: "Griler" },
  { name: "Safir", code: "P-1860", color: "#3a5a9e", family: "Maviler" },
  { name: "Zümrüt", code: "P-1970", color: "#2a8a5a", family: "Yeşiller" },
  { name: "Ceviz", code: "P-1320", color: "#6b4a2a", family: "Kahverengiler" },
];

const colorFamilies = ["Tümü", "Bejler", "Yeşiller", "Maviler", "Griler", "Kahverengiler", "Morlar"];

const ITEMS_PER_PAGE = 24;

export default function TumRenkler() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState("Tümü");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState({ family: true, code: false, lightness: false, temperature: false, collection: false });

  const toggleFavorite = (code: string) => {
    setFavorites((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const filteredColors = useMemo(() => {
    let result = allColors;

    if (selectedFamily !== "Tümü") {
      result = result.filter((c) => c.family === selectedFamily);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
      );
    }

    if (sortBy === "name-asc") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, "tr"));
    } else if (sortBy === "name-desc") {
      result = [...result].sort((a, b) => b.name.localeCompare(a.name, "tr"));
    } else if (sortBy === "code-asc") {
      result = [...result].sort((a, b) => a.code.localeCompare(b.code));
    }

    return result;
  }, [searchQuery, selectedFamily, sortBy]);

  const totalPages = Math.ceil(filteredColors.length / ITEMS_PER_PAGE);
  const paginatedColors = filteredColors.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleFamilyChange = (family: string) => {
    setSelectedFamily(family);
    setCurrentPage(1);
  };

  const toggleSection = (section: keyof typeof filterOpen) => {
    setFilterOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Tüm Renkler | Samsun Boya Renk Kataloğu"
        description="Samsun Boya'nın tüm renk koleksiyonunu keşfedin. Bejler, yeşiller, maviler, griler ve daha fazlası. İç cephe ve dış cephe boya renkleri."
        keywords="tüm boya renkleri, samsun boya renk kataloğu, iç cephe renkleri, dış cephe renkleri, boya renk paleti"
        canonical="https://samsunboya.com/tum-renkler"
      />
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-24 bg-[#0b0b0b] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-white/50 hover:text-white transition-colors">Ana Sayfa</Link>
            <span className="text-white/30">›</span>
            <Link to="/renkler" className="text-white/50 hover:text-white transition-colors">Renkler</Link>
            <span className="text-white/30">›</span>
            <span className="text-[#ff2020]">Tüm Renkler</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar Filters */}
          <aside>
            <h1 className="text-3xl font-bold text-white mb-3">Tüm Renkler</h1>
            <p className="text-white/50 text-sm mb-8">
              Boya koleksiyonumuzdaki tüm renkleri keşfedin. Yaşam alanlarınıza en uygun rengi seçin, ilham renklere dönüştürün.
            </p>

            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold text-sm">FİLTRELE</h3>
                <button
                  onClick={() => { setSelectedFamily("Tümü"); setSearchQuery(""); setCurrentPage(1); }}
                  className="text-white/40 text-xs hover:text-white/70 transition-colors flex items-center gap-1"
                >
                  ↺ FİLTRELERİ TEMİZLE
                </button>
              </div>

              {/* Color Family Filter */}
              <div className="border-t border-white/[0.08] pt-4">
                <button
                  onClick={() => toggleSection("family")}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <span className="text-white font-semibold text-sm">Renk Ailesi</span>
                  {filterOpen.family ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
                {filterOpen.family && (
                  <div className="space-y-2 ml-1">
                    {colorFamilies.map((family) => (
                      <label
                        key={family}
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => handleFamilyChange(family)}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                          selectedFamily === family ? "border-[#ff2020]" : "border-white/30 group-hover:border-white/50"
                        }`}>
                          {selectedFamily === family && <div className="w-2 h-2 rounded-full bg-[#ff2020]" />}
                        </div>
                        <span className={`text-sm transition-colors ${
                          selectedFamily === family ? "text-white font-medium" : "text-white/60 group-hover:text-white/80"
                        }`}>
                          {family}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Renk Kodu Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("code")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Renk Kodu</span>
                  {filterOpen.code ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
              </div>

              {/* Açıklık / Koyuluk Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("lightness")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Açıklık / Koyuluk</span>
                  {filterOpen.lightness ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
              </div>

              {/* Sıcaklık Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("temperature")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Sıcaklık</span>
                  {filterOpen.temperature ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
              </div>

              {/* Koleksiyon Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("collection")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Koleksiyon</span>
                  {filterOpen.collection ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Grid Area */}
          <div>
            {/* Search & Sort Bar */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex-1 min-w-[200px] relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  placeholder="Renk adı veya kodu ile ara..."
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/50 text-sm">Sırala:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ff2020]/50 appearance-none cursor-pointer"
                >
                  <option value="name-asc">Ada Göre (A-Z)</option>
                  <option value="name-desc">Ada Göre (Z-A)</option>
                  <option value="code-asc">Koda Göre</option>
                </select>
              </div>
            </div>

            {/* Color Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {paginatedColors.map((color) => (
                <div
                  key={color.code}
                  className="group bg-white/[0.04] border border-white/[0.08] rounded-xl overflow-hidden hover:border-white/20 transition-all"
                >
                  <div
                    className="aspect-square relative"
                    style={{ backgroundColor: color.color }}
                  >
                    <button
                      onClick={() => toggleFavorite(color.code)}
                      className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart
                        size={14}
                        className={favorites.includes(color.code) ? "text-[#ff2020] fill-[#ff2020]" : "text-white"}
                      />
                    </button>
                  </div>
                  <div className="p-2.5">
                    <p className="text-white text-xs font-semibold truncate">{color.name}</p>
                    <p className="text-white/40 text-[10px]">{color.code}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {paginatedColors.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/50 text-lg">Aramanıza uygun renk bulunamadı.</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedFamily("Tümü"); setCurrentPage(1); }}
                  className="mt-4 text-[#ff2020] text-sm font-semibold hover:underline"
                >
                  Filtreleri Temizle
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.06] border border-white/[0.08] text-white/60 hover:border-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={14} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                      currentPage === page
                        ? "bg-[#ff2020] text-white"
                        : "bg-white/[0.06] border border-white/[0.08] text-white/60 hover:border-white/20"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.06] border border-white/[0.08] text-white/60 hover:border-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            {/* Results count */}
            <p className="text-white/30 text-xs text-center mt-4">
              {filteredColors.length} renk bulundu
            </p>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}