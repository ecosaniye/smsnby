import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.08]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/assets/logo-samsun-boya.png"
                alt="Samsun Boya Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-white/60 text-sm mb-4">
              Samsun'un güvenilir boya mağazası. İç cephe, dış cephe ve dekoratif boya ürünleri ile profesyonel boya ustası hizmetleri.
            </p>
            <div className="flex gap-3">
              {[
                { name: "Instagram", url: "https://www.instagram.com/samsunboya" },
                { name: "Facebook", url: "https://www.facebook.com/samsunboya" },
                { name: "YouTube", url: "#" },
                { name: "LinkedIn", url: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Samsun Boya ${social.name}`}
                  className="w-9 h-9 rounded-full bg-white/[0.08] flex items-center justify-center text-white/60 hover:bg-[#ff2020] hover:text-white transition-all duration-300 text-xs"
                >
                  {social.name[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Ürünler */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">ÜRÜNLER</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/renkler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun İç Cephe Boyaları">
                  İç Cephe Boyaları
                </Link>
              </li>
              <li>
                <Link to="/renkler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Dış Cephe Boyaları">
                  Dış Cephe Boyaları
                </Link>
              </li>
              <li>
                <Link to="/renkler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Dekoratif Boyalar">
                  Dekoratif Boyalar
                </Link>
              </li>
              <li>
                <Link to="/renkler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Endüstriyel Boyalar">
                  Endüstriyel Boyalar
                </Link>
              </li>
            </ul>
          </div>

          {/* Hizmetler */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">HİZMETLER</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/renkler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Ücretsiz Renk Danışmanlığı">
                  Renk Danışmanlığı
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya Ürünleri">
                  Tüm Ürünler
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya Astar ve Macun">
                  Astar & Macun
                </Link>
              </li>
              <li>
                <Link to="/kampanya" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya Kampanyaları">
                  Kampanyalar
                </Link>
              </li>
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">KURUMSAL</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/hakkimizda" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya Hakkında">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link to="/tavsiyeler" className="text-white/50 text-sm hover:text-white transition-colors" title="Boya Tavsiyeleri ve Rehber">
                  Blog & Tavsiyeler
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya İletişim">
                  İletişim
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="text-white/50 text-sm hover:text-white transition-colors" title="Samsun Boya Mağaza Konumları">
                  Mağazalarımız
                </Link>
              </li>
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">İLETİŞİM</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+903620000000" className="flex items-center gap-2 text-white/50 text-sm hover:text-white transition-colors" aria-label="Samsun Boya Telefon">
                  <Phone size={14} className="text-[#ff2020]" />
                  0362 000 00 00
                </a>
              </li>
              <li>
                <a href="mailto:info@samsunboya.com" className="flex items-center gap-2 text-white/50 text-sm hover:text-white transition-colors" aria-label="Samsun Boya E-posta">
                  <Mail size={14} className="text-[#ff2020]" />
                  info@samsunboya.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin size={14} className="text-[#ff2020]" />
                Atakum, Samsun, Türkiye
              </li>
            </ul>
            <div className="mt-4">
              <a
                href="https://wa.me/903620000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1da851] transition-all"
                aria-label="Samsun Boya WhatsApp"
              >
                WhatsApp ile Yazın
              </a>
            </div>
          </div>
        </div>

        {/* Hizmet Bölgeleri - Internal Linking for Local SEO */}
        <div className="mt-12 pt-8 border-t border-white/[0.08]">
          <h4 className="text-white/40 text-xs font-semibold mb-3">HİZMET BÖLGELERİMİZ</h4>
          <p className="text-white/30 text-xs leading-relaxed">
            Atakum boya mağazası • İlkadım boya mağazası • Canik boya hizmeti • Tekkeköy boya • Bafra boya • Terme boya • Çarşamba boya • Vezirköprü boya • Samsun iç cephe boya • Samsun dış cephe boya • Samsun dekoratif boya • Samsun boya ustası • Samsun boya badana • Polisan bayii Samsun • Marshall bayii Samsun
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.08] py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">© 2026 Samsun Boya. Tüm hakları saklıdır.</p>
          <div className="flex gap-4">
            <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
              Kullanım Koşulları
            </a>
            <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
              Gizlilik Politikası
            </a>
            <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
              KVKK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}