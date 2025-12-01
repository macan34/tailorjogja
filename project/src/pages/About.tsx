import { useEffect, useState } from 'react';
import { Award, Target, Users, TrendingUp, Heart, Zap } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

// Default fallback data
const DEFAULT_DATA = {
  hero_title: 'Tentang TailorJogja',
  hero_subtitle: 'Perjalanan kami dalam menghadirkan layanan konveksi premium dengan dedikasi, integritas, dan komitmen pada kualitas',
  vision: 'Menjadi konveksi premium pilihan utama di Indonesia',
  description1: 'TailorJogja berdiri sejak 2013 dengan visi menjadi penyedia layanan konveksi terpercaya yang mengutamakan kualitas, ketepatan waktu, dan kepuasan pelanggan. Dimulai dari workshop kecil dengan 3 mesin jahit, kini kami telah berkembang menjadi salah satu konveksi terkemuka di Yogyakarta.',
  description2: 'Dengan pengalaman lebih dari 10 tahun, kami telah melayani ribuan klien dari berbagai sektor - mulai dari institusi pendidikan, perusahaan korporat, hingga individu yang membutuhkan garment custom berkualitas premium.',
  description3: 'Tim profesional kami yang terdiri dari penjahit berpengalaman, quality control yang ketat, dan customer service yang responsif, siap membantu mewujudkan kebutuhan konveksi Anda dengan hasil terbaik.',
  stats: [
    { value: '10+', label: 'Tahun Pengalaman' },
    { value: '5000+', label: 'Klien Puas' },
    { value: '50.000+', label: 'Produk Terjual' },
    { value: '98%', label: 'Kepuasan Pelanggan' },
  ],
  values: [
    {
      icon: 'Award',
      title: 'Kualitas Premium',
      desc: 'Kami berkomitmen menghadirkan produk dengan jahitan terbaik dan bahan berkualitas tinggi yang tahan lama.',
    },
    {
      icon: 'Heart',
      title: 'Pelayanan Terbaik',
      desc: 'Kepuasan pelanggan adalah prioritas utama. Kami siap membantu dari konsultasi hingga after-sales.',
    },
    {
      icon: 'Zap',
      title: 'Inovasi Berkelanjutan',
      desc: 'Terus berinovasi dalam desain, teknologi produksi, dan layanan untuk memenuhi kebutuhan pasar.',
    },
    {
      icon: 'Users',
      title: 'Kemitraan Jangka Panjang',
      desc: 'Membangun hubungan jangka panjang dengan klien melalui kepercayaan dan konsistensi kualitas.',
    },
  ],
  team: [
    {
      name: 'Budi Setiawan',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      desc: '15 tahun pengalaman di industri garment',
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Head of Production',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      desc: 'Ahli pola dan jahitan dengan sertifikasi internasional',
    },
    {
      name: 'Agus Prasetyo',
      role: 'Quality Control Manager',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      desc: 'Memastikan setiap produk memenuhi standar kualitas',
    },
  ],
  timeline: [
    { year: '2013', event: 'TailorJogja didirikan dengan 3 mesin jahit dan 5 karyawan' },
    { year: '2015', event: 'Ekspansi layanan dan penambahan divisi custom garment' },
    { year: '2017', event: 'Melayani 500+ klien korporat dan institusi pendidikan' },
    { year: '2019', event: 'Pembukaan workshop baru dengan kapasitas produksi 1000+ pcs/bulan' },
    { year: '2021', event: 'Penerapan sistem digital untuk efisiensi dan transparansi' },
    { year: '2023', event: 'Pencapaian 5000+ klien puas dan ekspansi tim hingga 30+ karyawan' },
  ],
};

export default function About() {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState(true);
  const [aboutData, setAboutData] = useState<any>(DEFAULT_DATA);

  // Icon mapping untuk dynamic rendering
  const iconMap: any = {
    Award,
    Heart,
    Zap,
    Users,
    Target,
    TrendingUp
  };

  useEffect(() => {
    loadAboutData();
  }, []);

  const loadAboutData = async () => {
    try {
      console.log('🔄 Loading about data from Supabase...');
      
      const { data, error } = await supabase
        .from('about')
        .select('*')
        .limit(1)
        .single();

      if (error) {
        console.warn('⚠️ Error loading about data, using default:', error.message);
        // Tetap gunakan default data yang sudah di-set
        setLoading(false);
        return;
      }

      if (data) {
        console.log('✅ About data loaded successfully');
        // Merge dengan default data untuk memastikan semua field ada
        setAboutData({
          ...DEFAULT_DATA,
          ...data,
          stats: data.stats || DEFAULT_DATA.stats,
          values: data.values || DEFAULT_DATA.values,
          team: data.team || DEFAULT_DATA.team,
          timeline: data.timeline || DEFAULT_DATA.timeline,
        });
      }
    } catch (err) {
      console.error('❌ Error loading about data:', err);
      // Tetap gunakan default data
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-[#0A1F44] text-lg font-semibold">Memuat data...</p>
        </div>
      </div>
    );
  }

  const stats = aboutData.stats || [];
  const values = aboutData.values || [];
  const team = aboutData.team || [];
  const timeline = aboutData.timeline || [];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {aboutData.hero_title || 'Tentang TailorJogja'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {aboutData.hero_subtitle || 'Perjalanan kami dalam menghadirkan layanan konveksi premium'}
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.pexels.com/photos/3059748/pexels-photo-3059748.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="TailorJogja Workshop"
                  className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
                  onError={(e) => {
                    console.warn('Failed to load image, using fallback');
                    e.currentTarget.src = 'https://via.placeholder.com/800x500?text=TailorJogja+Workshop';
                  }}
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-6">
                  Dedikasi Kami untuk Kualitas Terbaik
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {aboutData.description1}
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {aboutData.description2}
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {aboutData.description3}
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-lg flex items-center justify-center">
                    <Target size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0A1F44]">Visi Kami</div>
                    <div className="text-gray-600">{aboutData.vision}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat: any, index: number) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#D4AF37] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Prinsip yang menjadi fondasi dalam setiap layanan dan produk yang kami hasilkan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value: any, index: number) => {
              const IconComponent = iconMap[value.icon] || Award;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0A1F44] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-[#0A1F44] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tim Profesional Kami
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Dibalik setiap produk berkualitas, ada tim profesional yang berdedikasi tinggi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member: any, index: number) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image || 'https://via.placeholder.com/400x320?text=Team+Member'}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      console.warn(`Failed to load team image for ${member.name}`);
                      e.currentTarget.src = 'https://via.placeholder.com/400x320?text=' + encodeURIComponent(member.name);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44] to-transparent" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <div className="text-[#D4AF37] font-semibold mb-2">
                  {member.role}
                </div>
                <p className="text-gray-300 text-sm">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F44] mb-4">
                Perjalanan Kami
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Tonggak penting dalam pertumbuhan dan perkembangan TailorJogja
              </p>
            </div>
            <div className="space-y-8">
              {timeline.map((item: any, index: number) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-full flex items-center justify-center text-white font-bold">
                      {item.year}
                    </div>
                  </div>
                  <div className="flex-1 pt-4">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Mari Bergabung dengan Ribuan Klien Kami
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Wujudkan kebutuhan konveksi Anda bersama TailorJogja dan rasakan perbedaan kualitas premium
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