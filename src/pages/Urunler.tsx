import { Link } from "react-router-dom";
import { Search, Heart, ChevronDown, ChevronUp, ArrowRight, ArrowLeft, ShoppingCart } from "lucide-react";
import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const allProducts = [
  { name: "Elegans İç Cephe", code: "IC-001", color: "#f5f0e8", category: "İç Cephe", brand: "Polisan", price: "₺450" },
  { name: "Natura Mat Beyaz", code: "IC-002", color: "#faf8f4", category: "İç Cephe", brand: "Polisan", price: "₺380" },
  { name: "Elegans Satin", code: "IC-003", color: "#e8e4dc", category: "İç Cephe", brand: "Polisan", price: "₺520" },
  { name: "Maxima Dış Cephe", code: "DC-001", color: "#d4c5a9", category: "Dış Cephe", brand: "Polisan", price: "₺680" },
  { name: "Exelans Dış Cephe", code: "DC-002", color: "#c9b896", category: "Dış Cephe", brand: "Polisan", price: "₺750" },
  { name: "Silikon Dış Cephe", code: "DC-003", color: "#b8b8b8", category: "Dış Cephe", brand: "Polisan", price: "₺620" },
  { name: "Dekoratif Saten", code: "DK-001", color: "#a8c4d4", category: "Dekoratif", brand: "Polisan", price: "₺890" },
  { name: "Venüs Efekt", code: "DK-002", color: "#b8a9d4", category: "Dekoratif", brand: "Polisan", price: "₺1.250" },
  { name: "Metalik Boya", code: "DK-003", color: "#c8c8c8", category: "Dekoratif", brand: "Polisan", price: "₺980" },
  { name: "Astar Beyaz", code: "AS-001", color: "#ffffff", category: "Astar", brand: "Polisan", price: "₺280" },
  { name: "Akrilik Astar", code: "AS-002", color: "#f0ece4", category: "Astar", brand: "Polisan", price: "₺320" },
  { name: "Dış Cephe Astar", code: "AS-003", color: "#e8e0d4", category: "Astar", brand: "Polisan", price: "₺350" },
  { name: "Permopolit İç Cephe", code: "IC-004", color: "#f8f4ec", category: "İç Cephe", brand: "Permopolit", price: "₺420" },
  { name: "Permopolit Satin", code: "IC-005", color: "#ece8e0", category: "İç Cephe", brand: "Permopolit", price: "₺480" },
  { name: "Permopolit Dış Cephe", code: "DC-004", color: "#d8d0c4", category: "Dış Cephe", brand: "Permopolit", price: "₺590" },
  { name: "Macun Beyaz", code: "MC-001", color: "#fafafa", category: "Macun", brand: "Polisan", price: "₺180" },
  { name: "Alçı Macun", code: "MC-002", color: "#f5f5f5", category: "Macun", brand: "Polisan", price: "₺220" },
  { name: "Dış Cephe Macun", code: "MC-003", color: "#eeeeee", category: "Macun", brand: "Polisan", price: "₺260" },
  { name: "Tavan Boyası", code: "IC-006", color: "#ffffff", category: "İç Cephe", brand: "Polisan", price: "₺340" },
  { name: "Anti-Küf Boya", code: "IC-007", color: "#f0f0f0", category: "İç Cephe", brand: "Polisan", price: "₺560" },
  { name: "Isı Yalıtım Boyası", code: "DC-005", color: "#e0dcd4", category: "Dış Cephe", brand: "Polisan", price: "₺920" },
  { name: "Elastik Dış Cephe", code: "DC-006", color: "#d4d0c8", category: "Dış Cephe", brand: "Polisan", price: "₺780" },
  { name: "Taş Efekt", code: "DK-004", color: "#9e9688", category: "Dekoratif", brand: "Polisan", price: "₺1.450" },
  { name: "Kum Efekt", code: "DK-005", color: "#c4b89e", category: "Dekoratif", brand: "Polisan", price: "₺1.100" },
  { name: "Vernik Parlak", code: "VR-001", color: "#f8e8c0", category: "Vernik", brand: "Polisan", price: "₺380" },
  { name: "Vernik Mat", code: "VR-002", color: "#e8d8b8", category: "Vernik", brand: "Polisan", price: "₺360" },
  { name: "Ahşap Vernik", code: "VR-003", color: "#c4a070", category: "Vernik", brand: "Polisan", price: "₺420" },
  { name: "Sentetik Boya", code: "SN-001", color: "#4a7a9e", category: "Sentetik", brand: "Polisan", price: "₺310" },
  { name: "Yağlı Boya", code: "SN-002", color: "#6b8e6b", category: "Sentetik", brand: "Polisan", price: "₺290" },
  { name: "Antipas", code: "SN-003", color: "#8a4a2a", category: "Sentetik", brand: "Polisan", price: "₺250" },
];

const categories = ["Tümü", "İç Cephe", "Dış Cephe", "Dekoratif", "Astar", "Macun", "Vernik", "Sentetik"];
const brands = ["Tümü", "Polisan", "Permopolit"];

const ITEMS_PER_PAGE = 18;

export default function Urunler() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [selectedBrand, setSelectedBrand] = useState("Tümü");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState({ category: true, brand: true, price: false, type: false });

  const toggleFavorite = (code: string) => {
    setFavorites((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (selectedCategory !== "Tümü") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand !== "Tümü") {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)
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
  }, [searchQuery, selectedCategory, selectedBrand, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const toggleSection = (section: keyof typeof filterOpen) => {
    setFilterOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Ürünler | Samsun Boya - İç Cephe, Dış Cephe, Dekoratif Boyalar"
        description="Samsun Boya ürün kataloğu. Polisan ve Permopolit iç cephe, dış cephe, dekoratif boya, astar, macun ve vernik ürünleri. En uygun fiyatlarla orijinal boya ürünleri."
        keywords="samsun boya ürünleri, polisan boya fiyatları, iç cephe boya, dış cephe boya, dekoratif boya, boya astar, boya macun"
        canonical="https://samsunboya.com/urunler"
      />
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-24 bg-[#0b0b0b] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-white/50 hover:text-white transition-colors">Ana Sayfa</Link>
            <span className="text-white/30">›</span>
            <span className="text-[#ff2020]">Ürünler</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar Filters */}
          <aside>
            <h1 className="text-3xl font-bold text-white mb-3">Ürünler</h1>
            <p className="text-white/50 text-sm mb-8">
              Boya koleksiyonumuzdaki tüm ürünleri keşfedin. Yaşam alanlarınıza en uygun ürünü seçin, kaliteli boyalarla mekanlarınızı dönüştürün.
            </p>

            <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold text-sm">FİLTRELE</h3>
                <button
                  onClick={() => { setSelectedCategory("Tümü"); setSelectedBrand("Tümü"); setSearchQuery(""); setCurrentPage(1); }}
                  className="text-white/40 text-xs hover:text-white/70 transition-colors flex items-center gap-1"
                >
                  ↺ FİLTRELERİ TEMİZLE
                </button>
              </div>

              {/* Category Filter */}
              <div className="border-t border-white/[0.08] pt-4">
                <button
                  onClick={() => toggleSection("category")}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <span className="text-white font-semibold text-sm">Kategori</span>
                  {filterOpen.category ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
                {filterOpen.category && (
                  <div className="space-y-2 ml-1">
                    {categories.map((cat) => (
                      <label
                        key={cat}
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => handleCategoryChange(cat)}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                          selectedCategory === cat ? "border-[#ff2020]" : "border-white/30 group-hover:border-white/50"
                        }`}>
                          {selectedCategory === cat && <div className="w-2 h-2 rounded-full bg-[#ff2020]" />}
                        </div>
                        <span className={`text-sm transition-colors ${
                          selectedCategory === cat ? "text-white font-medium" : "text-white/60 group-hover:text-white/80"
                        }`}>
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Brand Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("brand")}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <span className="text-white font-semibold text-sm">Marka</span>
                  {filterOpen.brand ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
                {filterOpen.brand && (
                  <div className="space-y-2 ml-1">
                    {brands.map((brand) => (
                      <label
                        key={brand}
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => handleBrandChange(brand)}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                          selectedBrand === brand ? "border-[#ff2020]" : "border-white/30 group-hover:border-white/50"
                        }`}>
                          {selectedBrand === brand && <div className="w-2 h-2 rounded-full bg-[#ff2020]" />}
                        </div>
                        <span className={`text-sm transition-colors ${
                          selectedBrand === brand ? "text-white font-medium" : "text-white/60 group-hover:text-white/80"
                        }`}>
                          {brand}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Price Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("price")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Fiyat Aralığı</span>
                  {filterOpen.price ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
                </button>
              </div>

              {/* Type Filter */}
              <div className="border-t border-white/[0.08] pt-4 mt-4">
                <button
                  onClick={() => toggleSection("type")}
                  className="flex items-center justify-between w-full"
                >
                  <span className="text-white font-semibold text-sm">Uygulama Alanı</span>
                  {filterOpen.type ? <ChevronUp size={16} className="text-white/50" /> : <ChevronDown size={16} className="text-white/50" />}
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
                  placeholder="Ürün adı veya kodu ile ara..."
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

            {/* Product Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {paginatedProducts.map((product) => (
                <div
                  key={product.code}
                  className="group bg-white/[0.04] border border-white/[0.08] rounded-xl overflow-hidden hover:border-white/20 transition-all"
                >
                  <div
                    className="aspect-square relative"
                    style={{ backgroundColor: product.color }}
                  >
                    <button
                      onClick={() => toggleFavorite(product.code)}
                      className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart
                        size={14}
                        className={favorites.includes(product.code) ? "text-[#ff2020] fill-[#ff2020]" : "text-white"}
                      />
                    </button>
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/40 backdrop-blur-sm rounded text-[10px] text-white/80 font-medium">
                      {product.category}
                    </div>
                  </div>
                  <div className="p-2.5">
                    <p className="text-white text-xs font-semibold truncate">{product.name}</p>
                    <p className="text-white/40 text-[10px]">{product.code}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[#ff2020] text-xs font-bold">{product.price}</span>
                      <button className="w-6 h-6 flex items-center justify-center rounded-md bg-white/[0.08] hover:bg-[#ff2020]/20 transition-colors">
                        <ShoppingCart size={11} className="text-white/60" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {paginatedProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/50 text-lg">Aramanıza uygun ürün bulunamadı.</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("Tümü"); setSelectedBrand("Tümü"); setCurrentPage(1); }}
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
              {filteredProducts.length} ürün bulundu
            </p>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}