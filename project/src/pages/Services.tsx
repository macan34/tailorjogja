import { useState, useEffect } from 'react';
import { Briefcase, Shirt, Wind, Scissors, TrendingUp, Check } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

type ServiceItem = {
  id: number;
  title: string;
  description: string;
  icon: string;
  image_url: string;
};

export default function Services() {
  const { navigateTo } = useNavigation();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load services dari database
  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    setLoading(true);
    
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('id', { ascending: true });

    if (!error && data) {
      setServices(data);
    } else {
      console.error('Error loading services:', error);
    }
    
    setLoading(false);
  }

  // Mapping icon dari string ke komponen
  const iconMap: { [key: string]: any } = {
    'Briefcase': Briefcase,
    'Shirt': Shirt,
    'Wind': Wind,
    'Scissors': Scissors,
    'TrendingUp': TrendingUp,
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-[#0A1F44] text-lg font-semibold">Memuat layanan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Layanan Konveksi Kami</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan konveksi premium dengan kualitas jahitan terbaik, bahan pilihan, dan harga yang kompetitif
          </p>
        </div>
      </section>

      {/* Services Section - Dynamic */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {services.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-[#0A1F44] mb-2">
                Belum Ada Layanan
              </h3>
              <p className="text-gray-600">
                Layanan sedang dalam proses penambahan
              </p>
            </div>
          ) : (
            <div className="space-y-16">
              {services.map((service, index) => {
                const IconComponent = iconMap[service.icon] || Shirt;
                
                return (
                  <div
                    key={service.id}
                    className={`flex flex-col ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-8 items-center`}
                  >
                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                      <img
                        src={service.image_url || 'https://via.placeholder.com/800x600?text=No+Image'}
                        alt={service.title}
                        className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Image+Error';
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-xl mb-4">
                        <IconComponent size={28} className="text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-[#0A1F44] mb-4">{service.title}</h2>
                      <p className="text-gray-600 mb-6 whitespace-pre-line">{service.description}</p>
                      
                      <div>
                        <button
                          onClick={() => navigateTo('contact')}
                          className="bg-[#0A1F44] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0D2557] transition-colors"
                        >
                          Pesan Sekarang
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0A1F44] mb-8 text-center">Mengapa Memilih TailorJogja?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Bahan Berkualitas Tinggi', desc: 'Kami hanya menggunakan bahan pilihan dari supplier terpercaya untuk memastikan kenyamanan dan durabilitas produk.' },
                { title: 'Jahitan Profesional', desc: 'Tim penjahit berpengalaman 10+ tahun dengan keahlian tinggi dalam berbagai jenis garment.' },
                { title: 'Harga Kompetitif', desc: 'Harga terbaik dengan kualitas premium. Tersedia paket hemat untuk pemesanan dalam jumlah besar.' },
                { title: 'Garansi Kepuasan', desc: 'Kami menjamin kepuasan Anda. Jika ada ketidaksesuaian, kami siap memperbaiki tanpa biaya tambahan.' },
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Siap Memesan?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Konsultasikan kebutuhan konveksi Anda dengan tim kami dan dapatkan penawaran terbaik
          </p>
          <button
            onClick={() => navigateTo('contact')}
            className="bg-[#D4AF37] text-[#0A1F44] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#B8941F] transition-colors shadow-lg"
          >
            Hubungi Kami Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}