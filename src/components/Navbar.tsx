import { Link, useLocation } from "react-router-dom";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "ANASAYFA", path: "/" },
  { name: "RENKLER", path: "/renkler" },
  { name: "ÜRÜNLER", path: "/urunler" },
  { name: "TAVSİYELER", path: "/tavsiyeler" },
  { name: "KAMPANYA", path: "/kampanya" },
  { name: "HAKKIMIZDA", path: "/hakkimizda" },
  { name: "İLETİŞİM", path: "/iletisim" },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/assets/logo-samsun-boya.png"
            alt="Samsun Boya Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors duration-200 ${
                location.pathname === link.path
                  ? "text-[#ff2020]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Contact Info */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Phone size={14} />
            <span>0362 000 00 00</span>
          </div>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <MapPin size={14} />
            <span>SAMSUN</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0b0b0b] border-t border-white/[0.08] px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "text-[#ff2020]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08] mt-4">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Phone size={14} />
              <span>0362 000 00 00</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <MapPin size={14} />
              <span>SAMSUN</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}