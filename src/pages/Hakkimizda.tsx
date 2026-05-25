import { ArrowRight, Diamond, Shield, Users, Lightbulb, Leaf, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import WhatsAppButton from "@/components/WhatsAppButton";

const IMAGES = {
  hero: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6y7mwaaagrq/hero-about-interior.png",
  consultant: "https://mgx-backend-cdn.metadl.com/generate/images/1259736/2026-05-21/o6zbu5yaagra/expert-consultant-portrait.png",
};

const values = [
  { icon: Diamond, title: "Kalite", desc: "En yüksek kalite standartlarında ürün ve hizmet" },
  { icon: Shield, title: "Güven", desc: "15 yılı aşkın deneyimle kazanılmış güvenilirlik" },
  { icon: Users, title: "Uzmanlık", desc: "Alanında uzman ve deneyimli ekip kadrosu" },
  { icon: Lightbulb, title: "Yenilikçilik", desc: "Sektördeki son trendleri takip eden yaklaşım" },
  { icon: Leaf, title: "Çevre Bilinci", desc: "Doğa dostu ürünler ve sürdürülebilir çözümler" },
  { icon: Heart, title: "Müşteri Odaklılık", desc: "Her müşteriye özel çözüm ve destek" },
];

const timeline = [
  { year: "2009", title: "Kuruluş", desc: "İlk mağazamızı Samsun'da açtık" },
  { year: "2012", title: "Büyüme", desc: "Ürün çeşitliliğimizi artırdık" },
  { year: "2016", title: "Genişleme", desc: "3 şubeye ulaştık" },
  { year: "2020", title: "Dijitalleşme", desc: "Online hizmetlerimizi başlattık" },
  { year: "2024", title: "Liderlik", desc: "Bölgenin lider boya mağazası olduk" },
];

const stats = [
  { value: "15+", label: "Yıllık Deneyim" },
  { value: "5000+", label: "Mutlu Müşteri" },
  { value: "1500+", label: "Tamamlanan Proje" },
  { value: "7/24", label: "Destek" },
];

export default function Hakkimizda() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SEOHead
        title="Hakkımızda | Samsun Boya - 15 Yıllık Güvenilir Boya Mağazası"
        description="Samsun Boya, 2009'dan beri Samsun'un güvenilir boya ve dekorasyon markası. Polisan yetkili bayii. 15+ yıl deneyim, 5000+ mutlu müşteri. Kalite, güven ve uzmanlık."
        keywords="samsun boya hakkında, samsun boya mağazası, polisan bayii samsun, samsun boya firmaları, güvenilir boya mağazası samsun"
        canonical="https://samsunboya.com/hakkimizda"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Hakkımızda" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
              Duvar Değil,{" "}
              <span className="text-[#ff2020]">Hayat Boyuyoruz.</span>
            </h1>
            <p className="text-white/70 text-lg mb-8">
              15 yılı aşkın tecrübemizle Samsun'un en güvenilir boya ve dekorasyon markasıyız. Kalite, güven ve müşteri memnuniyeti bizim için her şeyden önemli.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Diamond, text: "Kaliteli Ürünler" },
                { icon: Users, text: "Uzman Ekip" },
                { icon: Shield, text: "Güvenilir Hizmet" },
                { icon: Lightbulb, text: "Çözüm Odaklı" },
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

      {/* Stats & Intro */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={IMAGES.consultant}
                alt="Mağaza"
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div>
              <p className="text-[#ff2020] font-semibold text-sm mb-2">BİZ KİMİZ?</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Samsun'un Güvenilir <span className="text-[#ff2020]">Boya Markası</span>
              </h2>
              <p className="text-gray-600 mb-8">
                2009 yılından bu yana Samsun ve çevresinde kaliteli boya ürünleri ve profesyonel hizmet sunuyoruz. Polisan yetkili bayisi olarak orijinal ürün garantisi ile çalışıyoruz.
              </p>
              <button className="bg-[#050505] text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-[#1a1a1a] transition-all">
                DAHA FAZLA BİLGİ <ArrowRight size={16} />
              </button>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {stats.map((stat, i) => (
                  <div key={i} className="border-l-2 border-[#ff2020] pl-4">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-gray-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Değerlerimiz</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-full bg-[#ff2020]/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon size={28} className="text-[#ff2020]" />
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Yolculuğumuz</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {timeline.map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 text-center min-w-[180px] hover:shadow-md transition-all">
                <div className="text-[#ff2020] font-bold text-2xl mb-2">{item.year}</div>
                <h3 className="text-gray-900 font-bold mb-1">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#050505] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#ff2020] font-semibold text-sm mb-2">EKİBİMİZ</p>
              <h2 className="text-4xl font-bold mb-4">
                Uzman ve tutkulu <span className="text-[#ff2020]">ekibimiz</span>
              </h2>
              <p className="text-white/60 mb-8">
                Deneyimli ve alanında uzman ekibimiz, her projede en iyi sonucu elde etmek için tutkuyla çalışır.
              </p>
              <button className="border border-white/20 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-white/5 transition-all">
                EKİBİMİZİ TANIYIN <ArrowRight size={16} />
              </button>
            </div>
            <div className="flex justify-center">
              <img
                src={IMAGES.consultant}
                alt="Ekip"
                className="rounded-3xl max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}