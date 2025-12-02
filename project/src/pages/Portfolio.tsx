import { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

export default function Portfolio() {
  const { navigateTo } = useNavigation();
  const [filter, setFilter] = useState('all');
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Daftar lengkap semua kategori yang mungkin
  const allCategories = [
    { id: 'all', label: 'Semua' },
    { id: 'jas', label: 'Jas & Blazer' },
    { id: 'almamater', label: 'Almamater' },
    { id: 'jaket', label: 'Jaket & Hoodie' },
    { id: 'celana', label: 'Celana' },
    { id: 'seragam', label: 'Seragam' },
    { id: 'polo', label: 'Kaos Polo' },
    { id: 'bag', label: 'Bag' },
    { id: 'apd', label: 'APD' },
    { id: 'kaos', label: 'Kaos' },
    { id: 'kaoslengenpanjang', label: 'Kaos Lengan Panjang' },
    { id: 'kemeja', label: 'Kemeja' },
    { id: 'kemejapanjang', label: 'Kemeja Panjang' },
  ];

  // Load portfolio dari Supabase
  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    setLoading(true);
    
    const { data, error } = await supabase
      .from('portfolio')
      .select('*')
      .order('id', { ascending: false });

    if (!error && data) {
      setPortfolioItems(data);
    }
    
    setLoading(false);
  };

  // Ambil kategori unik dari portfolio items
  const availableCategories = Array.from(
    new Set(portfolioItems.map(item => item.category))
  );

  // Filter hanya kategori yang memiliki data
  const categories = allCategories.filter(
    cat => cat.id === 'all' || availableCategories.includes(cat.id)
  );

  const filteredItems = filter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-[#0A1F44] text-lg font-semibold">Memuat portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Portofolio Kami</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Lihat hasil karya terbaik kami yang telah dipercaya oleh berbagai institusi, perusahaan, dan klien personal
          </p>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat.id
                    ? 'bg-[#D4AF37] text-[#0A1F44] shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          
          {/* Counter */}
          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              Menampilkan <span className="font-bold text-[#D4AF37]">{filteredItems.length}</span> portfolio
              {filter !== 'all' && (
                <span className="ml-1">
                  dari kategori <span className="font-bold">{categories.find(c => c.id === filter)?.label}</span>
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📸</div>
              <h3 className="text-2xl font-bold text-[#0A1F44] mb-2">
                Belum Ada Portfolio
              </h3>
              <p className="text-gray-600 mb-8">
                {filter === 'all' 
                  ? 'Portfolio sedang dalam proses penambahan'
                  : `Belum ada portfolio untuk kategori ${categories.find(c => c.id === filter)?.label}`
                }
              </p>
              {filter !== 'all' && (
                <button
                  onClick={() => setFilter('all')}
                  className="bg-[#D4AF37] text-[#0A1F44] px-6 py-3 rounded-lg font-semibold hover:bg-[#B8941F] transition-colors"
                >
                  Lihat Semua Portfolio
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="relative overflow-hidden h-64 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "https://via.placeholder.com/400x300?text=Image+Not+Found";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#0A1F44] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {allCategories.find(c => c.id === item.category)?.label || item.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="text-sm text-[#D4AF37] font-semibold mb-2">
                      {allCategories.find(c => c.id === item.category)?.label}
                    </div>
                    <h3 className="text-xl font-bold text-[#0A1F44] mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-3 flex-grow">{item.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-sm text-gray-500 flex items-center gap-2">
                        <span>👤</span>
                        {item.client || 'Private Client'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Tertarik dengan Karya Kami?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Mari wujudkan proyek konveksi Anda bersama TailorJogja dengan kualitas terbaik
          </p>
          <button
            onClick={() => navigateTo('contact')}
            className="bg-[#D4AF37] text-[#0A1F44] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#B8941F] transition-colors shadow-lg hover:shadow-2xl"
          >
            Konsultasi Gratis
          </button>
        </div>
      </section>
    </div>
  );
}