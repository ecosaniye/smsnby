import { Link } from "react-router-dom";
import { ArrowRight, Shield, Award, Users, Truck, Heart, Paintbrush, Palette, Package, Wrench, Star, Phone, Quote, Lightbulb, Tag, HardHat, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import StructuredData from "@/components/StructuredData";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6y7moiaagra/hero-homepage-paint-products.png",
  portfolio: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zb34qaagsq/portfolio-projects-grid.png",
  promo: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zb32qaagsa/promo-banner-living-room.png",
};

const quickNav = [
  { icon: Paintbrush, label: "RENKLER", desc: "Binlerce renk seçeneği", path: "/renkler", title: "Samsun Boya Renk Kataloğu" },
  { icon: Package, label: "ÜRÜNLER", desc: "Tüm boya ürünlerimiz", path: "/urunler", title: "Samsun Boya Ürünleri" },
  { icon: Lightbulb, label: "TAVSİYELER", desc: "Profesyonel önerilerle doğru kararlar", path: "/tavsiyeler", title: "Boya Tavsiyeleri ve Rehber" },
  { icon: Tag, label: "KAMPANYA", desc: "Avantajlı fırsatları kaçırmayın", path: "/kampanya", title: "Boya Kampanyaları Samsun" },
  { icon: HardHat, label: "HAKKIMIZDA", desc: "Biz kimiz, neler yapıyoruz?", path: "/hakkimizda", title: "Samsun Boya Hakkında" },
  { icon: Mail, label: "İLETİŞİM", desc: "Bizimle iletişime geçin", path: "/iletisim", title: "Samsun Boya İletişim" },
];

const stats = [
  { value: "15+", label: "Yıllık Deneyim" },
  { value: "5000+", label: "Mutlu Müşteri" },
  { value: "1500+", label: "Tamamlanan Proje" },
  { value: "7/24", label: "Destek" },
];

const testimonials = [
  {
    name: "Ahmet Y.",
    location: "Atakum, Samsun",
    text: "Evimizin iç cephe boyasını Samsun Boya ekibiyle yaptırdık. Renk danışmanlığı hizmeti çok faydalı oldu, sonuçtan çok memnunuz.",
    rating: 5,
  },
  {
    name: "Fatma K.",
    location: "İlkadım, Samsun",
    text: "Polisan ürünlerini uygun fiyata bulduk. Ücretsiz teslimat ve profesyonel destek için teşekkürler.",
    rating: 5,
  },
  {
    name: "Mehmet D.",
    location: "Canik, Samsun",
    text: "Dış cephe boyama projemizi zamanında ve kaliteli bir şekilde tamamladılar. Kesinlikle tavsiye ediyorum.",
    rating: 5,
  },
];

const serviceAreas = [
  "Atakum", "İlkadım", "Canik", "Tekkeköy", "Bafra", "Terme", "Çarşamba", "Vezirköprü"
];

export default function Index() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Samsun Boya | İç & Dış Cephe Boyaları, Dekoratif Boyalar ve Boya Ustası Hizmeti"
        description="Samsun'un güvenilir boya mağazası. İç cephe, dış cephe, dekoratif boya ürünleri ve profesyonel boya ustası hizmetleri. Polisan yetkili bayii. Ücretsiz renk danışmanlığı ve teslimat."
        keywords="samsun boya, samsun boya mağazası, samsun boya firmaları, samsun iç cephe boya, samsun dış cephe boya, samsun dekoratif boya, samsun boya ustası, samsun polisan bayii, samsun boya badana, samsun boya hizmeti"
        canonical="https://samsunboya.com"
        ogImage={IMAGES.hero}
      />
      <StructuredData />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 min-h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Samsun Boya Mağazası - İç ve Dış Cephe Boya Ürünleri, Polisan Yetkili Bayii"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Samsun'un Güvenilir{" "}
              <span className="text-[#ff2020]">Boya Mağazası</span>
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-lg">
              İç cephe, dış cephe ve dekoratif boya ürünleri ile profesyonel boya ustası hizmetleri. Polisan yetkili bayii olarak orijinal ürün garantisi sunuyoruz.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/renkler"
                className="bg-[#ff2020] text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:bg-[#e01010] transition-all duration-300"
              >
                Renkleri Keşfet <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+903620000000"
                className="border border-white/20 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 hover:bg-white/5 transition-all duration-300"
                aria-label="Samsun Boya'yı hemen arayın"
              >
                <Phone size={18} /> Hemen Ara
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Navigation - Service Categories */}
      <section className="relative -mt-12 z-10 px-4 sm:px-6" aria-label="Samsun Boya Hizmet Kategorileri">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-[20px] shadow-xl px-4 sm:px-6 py-5 sm:py-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-2">
              {quickNav.map((item, i) => (
                <Link
                  key={i}
                  to={item.path}
                  title={item.title}
                  className="flex flex-col items-center text-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group sm:flex-row sm:text-left sm:items-center sm:gap-3 lg:flex-row lg:text-left"
                >
                  <div className="flex-shrink-0">
                    <item.icon size={28} className="text-gray-800 group-hover:text-[#ff2020] transition-colors" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-gray-900 font-bold text-xs sm:text-sm leading-tight">{item.label}</p>
                    <p className="text-gray-500 text-[10px] sm:text-[11px] leading-tight mt-0.5">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand & Services - Polisan Yetkili Bayii */}
      <section className="bg-white py-20" aria-label="Polisan Yetkili Bayii Samsun">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={IMAGES.hero}
                alt="Samsun Polisan Yetkili Bayii - Boya Ürünleri ve Renk Danışmanlığı"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div>
              <p className="text-[#ff2020] font-semibold text-sm mb-2">POLİSAN YETKİLİ BAYİİ</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Samsun'da Boya ve Dekorasyon{" "}
                <span className="text-[#ff2020]">Çözüm Ortağınız</span>
              </h2>
              <p className="text-gray-600 mb-8">
                15 yılı aşkın tecrübemizle Samsun'un en güvenilir boya mağazasıyız. İç cephe boyaları, dış cephe boyaları, dekoratif boyalar ve endüstriyel boya çözümleri sunuyoruz. Orijinal ürün garantisi ve profesyonel renk danışmanlığı hizmetimizle yanınızdayız.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Palette, text: "Ücretsiz Renk Danışmanlığı" },
                  { icon: Paintbrush, text: "Profesyonel Boya Uygulama" },
                  { icon: Shield, text: "Orijinal Ürün Garantisi" },
                  { icon: Truck, text: "Samsun Geneli Ücretsiz Teslimat" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white shadow-sm">
                    <item.icon size={20} className="text-[#ff2020]" />
                    <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/urunler"
                className="inline-flex items-center gap-2 bg-[#ff2020] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[#e01010] transition-all duration-300"
                title="Samsun Boya Tüm Ürünleri İncele"
              >
                Tüm Ürünleri İncele <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0b0b0b] py-16" aria-label="Samsun Boya İstatistikleri">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#ff2020] mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Customer Testimonials - Müşteri Yorumları */}
      <section className="bg-white py-20" aria-label="Samsun Boya Müşteri Yorumları">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Müşterilerimiz <span className="text-[#ff2020]">Ne Diyor?</span>
            </h2>
            <p className="text-gray-600">Samsun genelinde 5000'den fazla mutlu müşterimizin yorumları</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-3xl p-6 relative">
                <Quote size={32} className="text-[#ff2020]/20 absolute top-4 right-4" />
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.promo} alt="Samsun Boya Kampanyaları - Haftalık İndirimler" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff2020]/80 to-[#050505]/90" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Samsun'da Boya Fırsatları
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Polisan ve Permopolit ürünlerinde %20'ye varan indirimlerden yararlanın. Ücretsiz renk danışmanlığı ve teslimat fırsatını kaçırmayın!
          </p>
          <Link
            to="/kampanya"
            className="inline-flex items-center gap-2 bg-white text-[#050505] px-8 py-4 rounded-2xl font-bold hover:bg-white/90 transition-all"
            title="Samsun Boya Kampanyaları"
          >
            KAMPANYALARI GÖR <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Service Areas - Hizmet Bölgeleri */}
      <section className="bg-[#0b0b0b] py-16 border-t border-white/[0.08]" aria-label="Samsun Boya Hizmet Bölgeleri">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-white font-bold text-lg mb-6 text-center">Hizmet Bölgelerimiz</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 bg-white/[0.06] border border-white/[0.08] rounded-full text-white/70 text-sm hover:border-[#ff2020]/30 transition-all"
              >
                {area} Boya Hizmeti
              </span>
            ))}
          </div>
          <p className="text-white/40 text-xs text-center mt-6">
            Samsun boya mağazası | Samsun boya ustası | Samsun iç cephe boya | Samsun dış cephe boya | Samsun dekoratif boya | Polisan bayii Samsun
          </p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}