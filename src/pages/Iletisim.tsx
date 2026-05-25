import { Phone, Mail, MapPin, Clock, ArrowRight, Palette, ShoppingCart, Wrench, HeadphonesIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zagqiaagtq/hero-contact-interior.png",
};

const contactInfo = [
  { icon: Phone, title: "Bizi Arayın", value: "0362 000 00 00" },
  { icon: Mail, title: "E-Posta", value: "info@samsunboya.com" },
  { icon: MapPin, title: "Adres", value: "Atakum / İlkadım / Canik, Samsun" },
  { icon: Clock, title: "Çalışma Saatleri", value: "Pzt - Cmt: 09:00 - 18:00" },
];

const quickContact = [
  { icon: Palette, title: "Renk Danışmanlığı", desc: "Ücretsiz renk danışmanlığı hizmeti" },
  { icon: ShoppingCart, title: "Ürün ve Sipariş", desc: "Ürün bilgisi ve sipariş desteği" },
  { icon: Wrench, title: "Proje Desteği", desc: "Profesyonel proje planlama" },
  { icon: HeadphonesIcon, title: "Destek & İletişim", desc: "Genel destek ve bilgi" },
];

const locations = [
  { name: "Atakum Şube", address: "Atakum Mah. Atatürk Blv. No:123, Samsun", phone: "0362 000 00 01" },
  { name: "İlkadım Şube", address: "İlkadım Mah. Cumhuriyet Cad. No:45, Samsun", phone: "0362 000 00 02" },
  { name: "Canik Şube", address: "Canik Mah. İnönü Cad. No:78, Samsun", phone: "0362 000 00 03" },
];

export default function Iletisim() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="İletişim | Samsun Boya - Adres, Telefon ve Hizmet Noktaları"
        description="Samsun Boya iletişim bilgileri. Atakum, İlkadım, Canik şubelerimiz. Ücretsiz keşif talebi, renk danışmanlığı randevusu. 0362 000 00 00"
        keywords="samsun boya iletişim, samsun boya adresi, samsun boya telefon, samsun boya mağazası nerede, atakum boya mağazası, ilkadım boya mağazası"
        canonical="https://samsunboya.com/iletisim"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="İletişim" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Sizden haber almak{" "}
                <span className="text-[#ff2020]">bizim için önemli</span>
              </h1>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {contactInfo.map((info, i) => (
                <div key={i} className="bg-white/[0.06] border border-white/[0.08] rounded-2xl p-4">
                  <info.icon size={18} className="text-[#ff2020] mb-2" />
                  <p className="text-white/50 text-xs mb-1">{info.title}</p>
                  <p className="text-white text-sm font-medium">{info.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Quick Contact */}
      <section className="bg-[#0b0b0b] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">BİZE MESAJ GÖNDERİN</h2>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50"
                  />
                  <input
                    type="email"
                    placeholder="E-Posta Adresiniz"
                    className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Telefon Numaranız"
                    className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50"
                  />
                  <select className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white/40 text-sm focus:outline-none focus:border-[#ff2020]/50">
                    <option value="">Konu Seçiniz</option>
                    <option value="renk">Renk Danışmanlığı</option>
                    <option value="urun">Ürün Bilgisi</option>
                    <option value="proje">Proje Desteği</option>
                    <option value="diger">Diğer</option>
                  </select>
                </div>
                <textarea
                  placeholder="Mesajınız..."
                  rows={5}
                  className="w-full bg-white/[0.06] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#ff2020]/50 resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-[#ff2020] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#e01010] transition-all"
                >
                  MESAJ GÖNDER <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Quick Contact */}
            <div>
              <h2 className="text-2xl font-bold mb-6">HIZLI İLETİŞİM</h2>
              <div className="grid grid-cols-2 gap-4">
                {quickContact.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white/[0.06] border border-white/[0.08] rounded-2xl p-5 hover:border-[#ff2020]/30 transition-all cursor-pointer group"
                  >
                    <item.icon size={24} className="text-[#ff2020] mb-3" />
                    <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-white/50 text-xs">{item.desc}</p>
                    <ArrowRight size={14} className="text-white/30 mt-3 group-hover:text-[#ff2020] transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Locations */}
      <section className="bg-[#050505] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center">HİZMET NOKTALARIMIZ</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Map placeholder */}
            <div className="bg-[#0b0b0b] rounded-3xl min-h-[400px] flex items-center justify-center border border-white/[0.08] relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0b0b0b]" />
              </div>
              <div className="relative text-center">
                <MapPin size={48} className="text-[#ff2020] mx-auto mb-4" />
                <p className="text-white/60">Samsun, Türkiye</p>
                <div className="flex gap-4 mt-4 justify-center">
                  {["Atakum", "İlkadım", "Canik"].map((loc) => (
                    <span key={loc} className="text-xs bg-[#ff2020]/20 text-[#ff2020] px-3 py-1 rounded-full">
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Locations List */}
            <div className="bg-white rounded-3xl p-8">
              <div className="space-y-6">
                {locations.map((loc, i) => (
                  <div key={i} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
                    <h3 className="text-gray-900 font-bold mb-1">{loc.name}</h3>
                    <p className="text-gray-500 text-sm mb-1">{loc.address}</p>
                    <p className="text-gray-500 text-sm">{loc.phone}</p>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full bg-[#050505] text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#1a1a1a] transition-all">
                YOL TARİFİ AL <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}