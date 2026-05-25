import { ArrowRight, Shield, Award, Palette, Truck, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbztiaagrq/hero-campaign-products.png",
  beige: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaftaaagsq/color-family-beige-room.png",
  green: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zaipyaagta/color-family-green-room.png",
  blue: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zba3yaagta/color-family-blue-room.png",
  gray: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6za7hiaagsq/color-family-gray-room.png",
};

const campaigns = [
  {
    image: IMAGES.beige,
    badge: "%20 İNDİRİM",
    title: "Permopolit İç Cephe Boyalarında %20 İndirim",
    desc: "Tüm Permopolit iç cephe boyalarında geçerli özel indirim fırsatı.",
    expiry: "31 Mayıs 2026",
  },
  {
    image: IMAGES.green,
    badge: "2 AL 1 BEDAVA",
    title: "Polisan Exelans'ta 2 Al 1 Bedava",
    desc: "Exelans iç cephe boyalarında 2 alana 1 bedava kampanyası.",
    expiry: "15 Haziran 2026",
  },
  {
    image: IMAGES.blue,
    badge: "ÜCRETSİZ",
    title: "Ücretsiz Renk Danışmanlığı",
    desc: "Tüm boya alışverişlerinizde ücretsiz renk danışmanlığı hizmeti.",
    expiry: "Süresiz",
  },
  {
    image: IMAGES.gray,
    badge: "%15 İNDİRİM",
    title: "İşçilik Hizmetinde %15 İndirim",
    desc: "Profesyonel boya uygulama hizmetimizde %15 indirim.",
    expiry: "30 Haziran 2026",
  },
];

export default function Kampanya() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Samsun Boya Kampanyaları | İndirimli Boya Fiyatları ve Fırsatlar"
        description="Samsun'da boya kampanyaları ve indirimler. Polisan, Permopolit iç cephe ve dış cephe boyalarında özel fırsatlar. Ücretsiz teslimat ve renk danışmanlığı."
        keywords="samsun boya kampanya, boya indirimi samsun, polisan indirim, iç cephe boya fiyatları, dış cephe boya kampanya, samsun boya fırsatları"
        canonical="https://samsunboya.com/kampanya"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Kampanyalar" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
              Kaliteli boya,{" "}
              <span className="text-[#ff2020]">avantajlı fiyatlarla!</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              Evinizi güzelleştirirken tasarruf edin. Özel kampanyalarımızı kaçırmayın.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Shield, text: "Orijinal Ürün Garantisi" },
                { icon: Award, text: "En Uygun Fiyat" },
                { icon: Palette, text: "Uzman Destek" },
                { icon: Truck, text: "Hızlı Teslimat" },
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

      {/* Featured Campaigns */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">ÖNE ÇIKAN KAMPANYALAR</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaigns.map((campaign, i) => (
              <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#ff2020] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {campaign.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-gray-900 font-bold mb-2 text-sm">{campaign.title}</h3>
                  <p className="text-gray-500 text-sm mb-3">{campaign.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Clock size={12} />
                      <span>{campaign.expiry}</span>
                    </div>
                    <ArrowRight size={16} className="text-[#ff2020]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[#0b0b0b] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, text: "Orijinal Ürün Garantisi" },
              { icon: Award, text: "En İyi Fiyat Garantisi" },
              { icon: Palette, text: "Ücretsiz Renk Danışmanlığı" },
              { icon: Truck, text: "Ücretsiz Kargo" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon size={24} className="text-[#ff2020]" />
                <span className="text-white/70 text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#050505] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Kampanyalardan <span className="text-[#ff2020]">ilk siz haberdar olun!</span>
            </h2>
            <p className="text-white/60 mb-8">
              E-posta adresinizi bırakın, yeni kampanya ve fırsatlardan anında haberdar olun.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 bg-white/[0.06] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50"
              />
              <button className="bg-[#ff2020] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#e01010] transition-all whitespace-nowrap">
                ABONE OL
              </button>
            </div>
            <label className="flex items-center gap-2 mt-4 justify-center cursor-pointer">
              <input type="checkbox" className="rounded border-white/20" />
              <span className="text-white/50 text-xs">Kampanya ve pazarlama e-postaları almak istiyorum.</span>
            </label>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}