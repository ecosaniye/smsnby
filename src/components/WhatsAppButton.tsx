import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/903620000000?text=Merhaba%2C%20Samsun%20Boya%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Samsun Boya WhatsApp İletişim"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group"
    >
      <MessageCircle size={28} className="text-white" />
      <span className="absolute right-16 bg-white text-gray-800 text-sm font-medium px-3 py-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Bize yazın!
      </span>
    </a>
  );
}