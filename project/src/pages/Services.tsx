import { Briefcase, Shirt, Wind, Scissors, TrendingUp, Check } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

export default function Services() {
  const { navigateTo } = useNavigation();

  const services = [
    {
      icon: Briefcase,
      title: 'Jas & Blazer Premium',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Layanan pembuatan jas dan blazer custom dengan kualitas jahitan premium untuk kebutuhan formal dan semi-formal Anda.',
      features: [
        'Jas formal pria & wanita',
        'Blazer kantor & event',
        'Jas wedding & acara khusus',
        'Custom fit sesuai ukuran',
        'Pilihan bahan wool, polyester, linen',
        'Konsultasi desain gratis',
      ],
      priceRange: 'Mulai dari Rp 500.000',
    },
    {
      icon: Shirt,
      title: 'Almamater',
      image: 'https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spesialis pembuatan almamater kampus dan sekolah dengan jahitan rapi dan bahan berkualitas tinggi.',
      features: [
        'Almamater SMA & Universitas',
        'Jas lab & praktikum',
        'Toga wisuda',
        'Bordir nama & logo',
        'Berbagai pilihan warna',
        'Paket hemat untuk angkatan',
      ],
      priceRange: 'Mulai dari Rp 250.000',
    },
    {
      icon: Wind,
      title: 'Jaket & Hoodie',
      image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Pembuatan jaket dan hoodie custom untuk organisasi, komunitas, perusahaan, atau kebutuhan personal.',
      features: [
        'Jaket varsity & bomber',
        'Hoodie fleece & zipper',
        'Jaket windbreaker',
        'Sablon & bordir custom',
        'Desain logo khusus',
        'Minimal order 20 pcs',
      ],
      priceRange: 'Mulai dari Rp 150.000',
    },
    {
      icon: Scissors,
      title: 'Celana Custom',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Layanan pembuatan celana custom dengan berbagai model dan bahan pilihan sesuai kebutuhan Anda.',
      features: [
        'Celana kantor formal',
        'Celana chino & cargo',
        'Celana jogger',
        'Custom pola & ukuran',
        'Bahan katun, drill, jeans',
        'Garansi ukuran pas',
      ],
      priceRange: 'Mulai dari Rp 120.000',
    },
    {
      icon: TrendingUp,
      title: 'Seragam Kantor',
      image: 'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Solusi seragam korporat untuk perusahaan dengan desain profesional dan kualitas terjamin.',
      features: [
        'Kemeja kantor pria & wanita',
        'Seragam lapangan',
        'Batik seragam custom',
        'Logo & bordir perusahaan',
        'Paket bundling hemat',
        'Layanan antar untuk qty besar',
      ],
      priceRange: 'Mulai dari Rp 85.000',
    },
    {
      icon: Shirt,
      title: 'Kaos Polo',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Pembuatan kaos polo premium untuk event, promosi, atau seragam dengan berbagai pilihan bahan.',
      features: [
        'Polo shirt cotton combed',
        'Polo pique premium',
        'Sablon & bordir berkualitas',
        'Custom desain & warna',
        'Minimal order 50 pcs',
        'Harga grosir kompetitif',
      ],
      priceRange: 'Mulai dari Rp 45.000',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Layanan Konveksi Kami</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan konveksi premium dengan kualitas jahitan terbaik, bahan pilihan, dan harga yang kompetitif
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 items-center`}
              >
                <div className="w-full lg:w-1/2">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                  />
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-xl mb-4">
                    <service.icon size={28} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#0A1F44] mb-4">{service.title}</h2>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <Check size={20} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 inline-block mb-6">
                    <div className="text-sm text-gray-600 mb-1">Harga</div>
                    <div className="text-2xl font-bold text-[#D4AF37]">{service.priceRange}</div>
                  </div>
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
            ))}
          </div>
        </div>
      </section>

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
