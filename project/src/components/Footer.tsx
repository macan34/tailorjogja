import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

interface FooterData {
  company_name: string;
  company_tagline: string;
  company_description: string;
  instagram_url: string;
  facebook_url: string;
  address: string;
  phone: string;
  email: string;
  whatsapp_message: string;
}

export default function Footer() {
  const { navigateTo } = useNavigation();
  const [footerData, setFooterData] = useState<FooterData | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Load footer data dan services dari Supabase
  useEffect(() => {
    const loadFooterData = async () => {
      try {
        // Load footer settings
        const { data: footerSettings, error: footerError } = await supabase
          .from('footer_settings')
          .select('*')
          .eq('id', 1)
          .single();

        if (footerError) {
          console.error('Error loading footer:', footerError);
        }

        if (footerSettings) {
          setFooterData({
            company_name: footerSettings.company_name,
            company_tagline: footerSettings.company_tagline,
            company_description: footerSettings.company_description,
            instagram_url: footerSettings.instagram_url,
            facebook_url: footerSettings.facebook_url,
            address: footerSettings.address,
            phone: footerSettings.phone,
            email: footerSettings.email,
            whatsapp_message: footerSettings.whatsapp_message || 'Halo, saya ingin bertanya tentang layanan konveksi.',
          });
        }

        // Load services dari database
        const { data: servicesData, error: servicesError } = await supabase
          .from('services')
          .select('id, title')
          .order('id', { ascending: true });

        if (servicesError) {
          console.error('Error loading services:', servicesError);
        }

        if (servicesData) {
          setServices(servicesData);
        }

      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFooterData();

    // Real-time subscription untuk auto-update footer settings
    const footerChannel = supabase
      .channel('footer_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'footer_settings'
        },
        (payload) => {
          console.log('Footer updated:', payload);
          if (payload.new && typeof payload.new === 'object' && 'company_name' in payload.new) {
            const newData = payload.new as any;
            setFooterData({
              company_name: newData.company_name,
              company_tagline: newData.company_tagline,
              company_description: newData.company_description,
              instagram_url: newData.instagram_url,
              facebook_url: newData.facebook_url,
              address: newData.address,
              phone: newData.phone,
              email: newData.email,
              whatsapp_message: newData.whatsapp_message || 'Halo, saya ingin bertanya tentang layanan konveksi.',
            });
          }
        }
      )
      .subscribe();

    // Real-time subscription untuk auto-update services
    const servicesChannel = supabase
      .channel('services_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'services'
        },
        async () => {
          console.log('Services updated, reloading...');
          const { data } = await supabase
            .from('services')
            .select('id, title')
            .order('id', { ascending: true });
          
          if (data) {
            setServices(data);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(footerChannel);
      supabase.removeChannel(servicesChannel);
    };
  }, []);

  // Fallback data saat loading atau error
  const defaultData: FooterData = {
    company_name: 'Konveksi',
    company_tagline: 'Premium Garment',
    company_description: 'Spesialis konveksi premium dengan kualitas jahitan terbaik dan layanan profesional sejak 2013.',
    instagram_url: 'https://instagram.com',
    facebook_url: 'https://facebook.com',
    address: 'Jl. Kaliurang Km 5.5, Sleman, Yogyakarta',
    phone: '+62 812-3456-7890',
    email: 'info@tailorjogja.com',
    whatsapp_message: 'Halo TailorJogja, saya ingin bertanya tentang layanan konveksi.',
  };

  const defaultServices = [
    'Jas & Blazer',
    'Almamater',
    'Jaket & Hoodie',
    'Celana Custom',
    'Seragam Kantor',
    'Kaos Polo'
  ];

  const data = footerData || defaultData;
  const displayServices = services.length > 0 ? services : defaultServices.map((title, index) => ({ id: index, title }));

  // Fungsi untuk format nomor WhatsApp dengan pesan otomatis
  const getWhatsAppUrl = (phone: string, message: string): string => {
    // Hapus semua karakter non-digit
    const cleanPhone = phone.replace(/\D/g, '');
    // Jika dimulai dengan 0, ganti dengan 62
    const waNumber = cleanPhone.startsWith('0') 
      ? '62' + cleanPhone.substring(1) 
      : cleanPhone;
    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${waNumber}?text=${encodedMessage}`;
  };

  if (loading) {
    return (
      <footer className="bg-[#0A1F44] text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center text-gray-400">
            Loading footer...
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#0A1F44] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-lg flex items-center justify-center font-bold text-[#0A1F44]">
                {data.company_name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-lg">{data.company_name}</div>
                <div className="text-xs text-[#D4AF37]">{data.company_tagline}</div>
              </div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              {data.company_description}
            </p>
            <div className="flex space-x-3">
              <a
                href={data.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href={data.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-colors"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-[#D4AF37] mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-[#D4AF37] transition-colors">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('services')} className="hover:text-[#D4AF37] transition-colors">
                  Layanan
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('portfolio')} className="hover:text-[#D4AF37] transition-colors">
                  Portofolio
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-[#D4AF37] transition-colors">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-[#D4AF37] transition-colors">
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Services - Dynamic from Database */}
          <div>
            <h3 className="font-semibold text-[#D4AF37] mb-4">Layanan</h3>
            <ul className="space-y-2 text-sm">
              {displayServices.map((service) => (
                <li 
                  key={service.id} 
                  onClick={() => navigateTo('services')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - Dynamic with Links */}
          <div>
            <h3 className="font-semibold text-[#D4AF37] mb-4">Kontak</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                <span>{data.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-[#D4AF37] flex-shrink-0" />
                <a 
                  href={getWhatsAppUrl(data.phone, data.whatsapp_message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors hover:underline"
                  title="Chat via WhatsApp"
                >
                  {data.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-[#D4AF37] flex-shrink-0" />
                <a 
                  href={`mailto:${data.email}`}
                  className="hover:text-[#D4AF37] transition-colors hover:underline"
                  title="Kirim Email"
                >
                  {data.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/20 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {data.company_name} Garment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}