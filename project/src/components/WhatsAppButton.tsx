import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '628129834783';
  const message = 'Halo TailorJogja, saya ingin bertanya tentang layanan konveksi...';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-40 group"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
      <span className="absolute -top-12 right-0 bg-[#0A1F44] text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
        Chat Sekarang
      </span>
    </button>
  );
}
