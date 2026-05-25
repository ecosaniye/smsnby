import { ArrowRight, Home, Paintbrush, Sun, Shield, Palette, Lightbulb, Heart, Eye, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6y7koyaagsq/hero-recommendations-green-room.png",
  consultant: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbu5yaagra/expert-consultant-portrait.png",
  beige: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaftaaagsq/color-family-beige-room.png",
  green: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaipyaagta/color-family-green-room.png",
  blue: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zba3yaagta/color-family-blue-room.png",
  gray: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6za7hiaagsq/color-family-gray-room.png",
  brown: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbakiaagra/color-family-brown-room.png",
  purple: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbaeaaagsa/color-family-purple-room.png",
};

const categories = [
  { icon: Home, label: "Tümü" },
  { icon: Home, label: "İç Mekan" },
  { icon: Sun, label: "Dış Mekan" },
  { icon: Palette, label: "Renk Seçimi" },
  { icon: Paintbrush, label: "Uygulama" },
  { icon: Shield, label: "Bakım & Koruma" },
  { icon: Lightbulb, label: "İlham" },
];

const featuredTips = [
  {
    slug: "kucuk-salonlar-icin-renk-onerileri",
    image: IMAGES.beige,
    category: "İÇ MEKAN",
    title: "Küçük Salonlar İçin Renk Önerileri",
    desc: "Küçük alanları daha geniş göstermek için doğru renk seçimi rehberi.",
  },
  {
    slug: "dis-cephe-boyama-ipuclari",
    image: IMAGES.green,
    category: "DIŞ MEKAN",
    title: "Dış Cephe Boyama İpuçları",
    desc: "Dış cephe boyamasında dikkat edilmesi gereken noktalar ve öneriler.",
  },
  {
    slug: "duvar-boyama-rehberi",
    image: IMAGES.blue,
    category: "UYGULAMA",
    title: "Duvar Boyama Rehberi",
    desc: "Adım adım profesyonel duvar boyama teknikleri.",
  },
  {
    slug: "yatak-odasi-icin-ideal-renkler",
    image: IMAGES.purple,
    category: "RENK SEÇİMİ",
    title: "Yatak Odası İçin İdeal Renkler",
    desc: "Huzurlu bir uyku ortamı için en uygun renk paletleri.",
  },
];

const expertTips = [
  { slug: "dogal-isik-alan-odalar-icin-renk-onerileri", image: IMAGES.green, title: "Doğal Işık Alan Odalar İçin Renk Önerileri" },
  { slug: "koyu-renk-kullaniminda-dikkat-edilmesi-gerekenler", image: IMAGES.gray, title: "Koyu Renk Kullanımında Dikkat Edilmesi Gerekenler" },
  { slug: "boyadan-once-yuzey-hazirligi-nasil-yapilir", image: IMAGES.brown, title: "Boyadan Önce Yüzey Hazırlığı Nasıl Yapılır?" },
  { slug: "ic-cephe-boyalarinda-dogru-urun-secimi", image: IMAGES.blue, title: "İç Cephe Boyalarında Doğru Ürün Seçimi" },
  { slug: "boyalar-ne-kadar-surede-kurur", image: IMAGES.beige, title: "Boyalar Ne Kadar Sürede Kurur?" },
  { slug: "dis-cephede-renk-uyumu-nasil-saglanir", image: IMAGES.purple, title: "Dış Cephede Renk Uyumu Nasıl Sağlanır?" },
];

export default function Tavsiyeler() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Boya Tavsiyeleri ve Rehber | Samsun Boya - İç Mekan Nasıl Boyanır?"
        description="Uzman boya tavsiyeleri: İç mekan duvarları nasıl yenilenir, dış cephe boyama rehberi, renk seçimi ipuçları. Samsun'da profesyonel boya danışmanlığı."
        keywords="boya tavsiyeleri, iç mekan boyama rehberi, dış cephe boyama nasıl yapılır, renk seçimi ipuçları, samsun boya danışmanlığı, duvar boyama teknikleri"
        canonical="https://samsunboya.com/tavsiyeler"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Tavsiyeler" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-xl">
            <span className="text-[#ff2020] text-sm font-semibold uppercase tracking-wider">TAVSİYELER</span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-3 mb-4">
              Doğru renk,{" "}
              <span className="text-[#ff2020]">güzel yaşam.</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Uzmanlarımızdan boya ve dekorasyon tavsiyeleri ile evinizi dönüştürün.
            </p>
            <button className="bg-[#050505] border border-white/20 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:bg-white/5 transition-all">
              UZMANLARDAN DESTEK ALIN <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-[#0b0b0b] py-6 border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                  i === 0
                    ? "bg-[#ff2020] text-white"
                    : "bg-white/[0.06] text-white/70 hover:bg-white/[0.1]"
                }`}
              >
                <cat.icon size={16} />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recommendations */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wide">Öne Çıkan Tavsiyeler</h2>
            <button className="text-[#ff2020] text-sm font-semibold flex items-center gap-1 hover:underline">
              TÜM TAVSİYELERİ GÖR <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTips.map((tip, i) => (
              <Link key={i} to={`/tavsiyeler/${tip.slug}`} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#ff2020] text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">
                    {tip.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-gray-900 font-bold mt-1 mb-2 text-sm">{tip.title}</h3>
                  <p className="text-gray-500 text-xs mb-4">{tip.desc}</p>
                  <span className="text-[#ff2020] text-xs font-semibold flex items-center gap-1">
                    DEVAMINI OKU <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Consultation Banner */}
      <section className="bg-[#0b0b0b] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex items-center gap-8">
              <img
                src={IMAGES.consultant}
                alt="Uzman Danışman"
                className="rounded-3xl w-64 h-80 object-cover flex-shrink-0"
              />
              <div>
                <h2 className="text-3xl font-bold mb-3 leading-tight">
                  Eviniz için en doğru öneri için <span className="text-[#ff2020]">buradayız!</span>
                </h2>
                <p className="text-white/60 text-sm mb-6">
                  Uzman ekibimiz, eviniz için en uygun renkleri ve ürünleri seçmenizde size yardımcı olur.
                </p>
                <button className="bg-[#ff2020] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-[#e01010] transition-all text-sm">
                  ÜCRETSİZ DANIŞMANLIK ALIN <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="space-y-5">
              {[
                { title: "Ücretsiz Renk Danışmanlığı", desc: "Uzman ekibimizden ücretsiz renk danışmanlığı alın." },
                { title: "Uygulama Desteği", desc: "Boyama sürecinde profesyonel destek sağlıyoruz." },
                { title: "Ürün Seçimi", desc: "İhtiyacınıza en uygun ürünleri birlikte belirleyelim." },
                { title: "Uzman Ekip Desteği", desc: "Deneyimli ekibimiz her adımda yanınızda." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#ff2020]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle size={16} className="text-[#ff2020]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                    <p className="text-white/50 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Tips */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wide">Uzman İpuçları</h2>
            <button className="text-gray-900 text-sm font-semibold flex items-center gap-2 hover:text-[#ff2020] transition-colors">
              TÜM İPUÇLARI GÖR <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {expertTips.map((tip, i) => (
              <Link key={i} to={`/tavsiyeler/${tip.slug}`} className="group">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-3 bg-gray-100">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-gray-900 text-sm font-semibold mb-2 leading-tight">{tip.title}</p>
                <span className="text-gray-900 text-xs font-semibold flex items-center gap-2 group-hover:text-[#ff2020] transition-colors">
                  OKU <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, text: "Uzmanlardan güvenilir içerik" },
              { icon: Eye, text: "Deneyim ve tecrübe ile hazırlanır" },
              { icon: Lightbulb, text: "Pratik ve uygulanabilir çözümler" },
              { icon: Heart, text: "Eviniz için en doğru öneriler" },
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