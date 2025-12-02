import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Award, Clock, Shield, Users, Scissors, Shirt, Briefcase, Wind, TrendingUp, Check, MessageCircle } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

type Highlight = {
  title: string;
  desc: string;
};

type Service = {
  title: string;
  desc: string;
};

type Testimony = {
  name: string;
  company?: string;
  text: string;
  rating?: number;
};

type Portfolio = {
  img: string;
  title: string;
  cat: string;
};

type OrderStep = {
  step: string;
  title: string;
  desc: string;
};

type HomeContent = {
  hero_title?: string;
  hero_subtitle?: string;
  hero_images?: string[];
  highlights?: Highlight[];
  services?: Service[];
  testimonies?: Testimony[];
  portfolio_items?: Portfolio[];
  order_steps?: OrderStep[];
  cta_title?: string;
  cta_subtitle?: string;
  cta_button?: string;
  contact_phone?: string;
  contact_whatsapp?: string;
  contact_email?: string;
  contact_address?: string;
  whatsapp_message?: string;
};

export default function Home() {
  const { navigateTo } = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [content, setContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    loadContent();
    loadPortfolio();
  }, []);

  const loadContent = async () => {
    const { data, error } = await supabase
      .from("home_content")
      .select("*")
      .limit(1)
      .single();

    if (error) {
      console.error("Error loading content:", error);
    } else {
      setContent(data);
    }
    setLoading(false);
  };

  const loadPortfolio = async () => {
    // Load categories
    const { data: catData } = await supabase
      .from("portfolio_categories")
      .select("*")
      .order("id", { ascending: true });

    if (catData) {
      setCategories(catData);
    }

    // Load portfolio (ambil 6 item terbaru untuk homepage)
    const { data: portfolioData } = await supabase
      .from("portfolio")
      .select("*")
      .order("id", { ascending: false })
      .limit(6);

    if (portfolioData) {
      setPortfolioItems(portfolioData);
    }
  };

  const defaultHeroImages = [
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=1920',
    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=1920',
  ];

  const heroImages = content?.hero_images?.filter(img => img) || defaultHeroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const defaultFeatures = [
    { icon: Award, title: 'Kualitas Premium', desc: 'Jahitan rapi dengan bahan berkualitas tinggi' },
    { icon: Clock, title: 'Pengerjaan Cepat', desc: 'Proses produksi efisien tanpa kompromi kualitas' },
    { icon: Shield, title: 'Garansi Produk', desc: 'Jaminan kepuasan dan kualitas terjaga' },
    { icon: Users, title: 'Pengalaman 10+ Tahun', desc: 'Dipercaya oleh ribuan klien korporat & individu' },
  ];

  const defaultServices = [
    { icon: Briefcase, title: 'Jas & Blazer', desc: 'Jas formal, semi formal, blazer custom premium' },
    { icon: Shirt, title: 'Almamater', desc: 'Seragam almamater kampus & sekolah' },
    { icon: Wind, title: 'Jaket & Hoodie', desc: 'Jaket varsity, bomber, hoodie fleece' },
    { icon: Scissors, title: 'Celana Custom', desc: 'Celana kantor, chino, jogger custom' },
    { icon: TrendingUp, title: 'Seragam Kantor', desc: 'Seragam korporat & kemeja kantor' },
    { icon: Shirt, title: 'Kaos Polo', desc: 'Polo shirt premium untuk event & perusahaan' },
  ];

  const iconMap: { [key: string]: any } = {
    'Award': Award,
    'Clock': Clock,
    'Shield': Shield,
    'Users': Users,
    'Briefcase': Briefcase,
    'Shirt': Shirt,
    'Wind': Wind,
    'Scissors': Scissors,
    'TrendingUp': TrendingUp,
  };

  const features = (content?.highlights || defaultFeatures).map((f, i) => ({
    ...f,
    icon: defaultFeatures[i]?.icon || Award
  }));

  const services = (content?.services || defaultServices).map((s, i) => ({
    ...s,
    icon: defaultServices[i]?.icon || Shirt
  }));

  const testimonials = content?.testimonies || [
    { name: 'Budi Santoso', company: 'PT Maju Jaya', text: 'Kualitas jahitan sangat rapi dan bahan premium.', rating: 5 },
    { name: 'Rina Kusuma', company: 'Universitas Gajah Mada', text: 'Pengerjaan almamater cepat dan hasilnya memuaskan.', rating: 5 },
    { name: 'Ahmad Fauzi', company: 'CV Karya Mandiri', text: 'Sudah langganan 3 tahun, selalu puas dengan hasil.', rating: 5 },
  ];

  // Fungsi untuk mendapatkan label kategori berdasarkan ID
  const getCategoryLabel = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.label : categoryId;
  };

  const orderSteps = content?.order_steps || [
    { step: '01', title: 'Konsultasi', desc: 'Hubungi kami untuk konsultasi desain & kebutuhan' },
    { step: '02', title: 'Pilih Bahan', desc: 'Pilih dari ratusan jenis bahan berkualitas premium' },
    { step: '03', title: 'Ukur & Produksi', desc: 'Tim profesional kami mengukur & memproduksi' },
    { step: '04', title: 'Terima Pesanan', desc: 'Produk siap dengan kualitas terjamin' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A1F44] to-[#0D2557]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <div className="text-white text-xl">Memuat halaman...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* FLOATING WHATSAPP BUTTON */}
      <button
        onClick={() => {
          const whatsapp = content?.contact_whatsapp || '6281234567890';
          const message = content?.whatsapp_message || 'Halo TailorJogja, saya ingin bertanya tentang layanan konveksi...';
          window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
        }}
        className="fixed bottom-6 right-6 bg-[#25D366] text-white w-14 h-14 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-50 group"
        aria-label="Chat via WhatsApp"
      >
        <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-12 right-0 bg-[#0A1F44] text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          Chat Sekarang
        </span>
      </button>

      {/* HERO SECTION */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={img} alt={`Hero ${index + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F44]/90 to-[#0A1F44]/70" />
          </div>
        ))}

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <div className="inline-block bg-[#D4AF37] text-[#0A1F44] px-4 py-1 rounded-full text-sm font-semibold mb-4">
                Premium Garment Specialist
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                {content?.hero_title || 'Solusi Konveksi Premium untuk Setiap Kebutuhan'}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8">
                {content?.hero_subtitle || 'Menghadirkan kualitas jahitan terbaik dengan bahan pilihan, didukung pengalaman lebih dari 10 tahun dalam industri garment profesional'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigateTo('contact')}
                  className="bg-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#B8941F] transition-colors shadow-lg"
                >
                  Konsultasi Gratis
                </button>
                <button
                  onClick={() => navigateTo('portfolio')}
                  className="bg-white/10 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/30"
                >
                  Lihat Portofolio
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-colors"
        >
          <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-[#D4AF37] w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0A1F44] mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Layanan Konveksi Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai layanan konveksi premium dengan kualitas terjamin dan harga kompetitif
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
                onClick={() => navigateTo('services')}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors flex-shrink-0">
                    <service.icon size={24} className="text-[#D4AF37] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0A1F44] mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigateTo('services')}
              className="bg-[#0A1F44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0D2557] transition-colors"
            >
              Lihat Semua Layanan
            </button>
          </div>
        </div>
      </section>

      {/* PORTFOLIO - DYNAMIC FROM DATABASE */}
      <section className="py-20 bg-[#0A1F44] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Portofolio Kami</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Lihat hasil karya terbaik kami yang telah dipercaya oleh berbagai institusi dan perusahaan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioItems.length > 0 ? (
              portfolioItems.map((item) => (
                <div key={item.id} className="group relative overflow-hidden rounded-xl cursor-pointer" onClick={() => navigateTo('portfolio')}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.pexels.com/photos/1232459/pexels-photo-1232459.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] via-[#0A1F44]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 p-6">
                      <div className="text-[#D4AF37] text-sm font-semibold mb-1">{getCategoryLabel(item.category)}</div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      {item.client && (
                        <p className="text-white/80 text-sm mt-2">Klien: {item.client}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Fallback jika belum ada portfolio
              <div className="col-span-3 text-center py-12">
                <div className="text-6xl mb-4">📸</div>
                <p className="text-gray-300 text-lg mb-2">Portfolio akan segera ditampilkan</p>
                <p className="text-gray-400 text-sm">Hubungi kami untuk melihat hasil karya kami</p>
              </div>
            )}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigateTo('portfolio')}
              className="bg-[#D4AF37] text-[#0A1F44] px-8 py-3 rounded-lg font-semibold hover:bg-[#B8941F] transition-colors"
            >
              Lihat Semua Portofolio
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Apa Kata Klien Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kepercayaan dan kepuasan klien adalah prioritas utama kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <div className="flex mb-3">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{item.text}"</p>
                <div>
                  <div className="font-semibold text-[#0A1F44]">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER STEPS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">Alur Pemesanan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proses pemesanan yang mudah dan transparan untuk kenyamanan Anda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {orderSteps.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] text-white rounded-full text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0A1F44] mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {index < orderSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#B8941F]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {content?.cta_title || 'Siap Mewujudkan Konveksi Impian Anda?'}
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            {content?.cta_subtitle || 'Konsultasikan kebutuhan konveksi Anda dengan tim profesional kami sekarang juga'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
           <button
            onClick={() => {
              const whatsapp = content?.contact_whatsapp?.trim() || "6281234567890";
              const message = content?.whatsapp_message?.trim() || "Halo, saya ingin konsultasi tentang konveksi";

              window.open(
                `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
                "_blank"
              );
            }}
            className="bg-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#B8941F] transition-colors shadow-lg"
          >
            {content?.cta_button || "Hubungi Kami Sekarang"}
          </button>

            <div className="flex items-center space-x-2 text-gray-300">
              <Check size={20} className="text-[#D4AF37]" />
              <span>Konsultasi Gratis</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-300">
              <Check size={20} className="text-[#D4AF37]" />
              <span>Garansi Kualitas</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}