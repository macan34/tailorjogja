import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook, Save, RefreshCw, ArrowLeft, MessageCircle } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { supabase } from '../../lib/supabase';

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
  services: string[];
}

export default function FooterEditor() {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  
  const [footerData, setFooterData] = useState<FooterData>({
    company_name: 'TailorJogja',
    company_tagline: 'Premium Garment',
    company_description: 'Spesialis konveksi premium dengan kualitas jahitan terbaik dan layanan profesional sejak 2013.',
    instagram_url: 'https://instagram.com',
    facebook_url: 'https://facebook.com',
    address: 'Jl. Kaliurang Km 5.5, Sleman, Yogyakarta',
    phone: '+62 812-3456-7890',
    email: 'info@tailorjogja.com',
    whatsapp_message: 'Halo TailorJogja, saya ingin bertanya tentang layanan konveksi.',
    services: [
      'Jas & Blazer',
      'Almamater',
      'Jaket & Hoodie',
      'Celana Custom',
      'Seragam Kantor',
      'Kaos Polo'
    ]
  });

  // Load data dari Supabase
  const loadFooterData = async (): Promise<void> => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('footer_settings')
        .select('*')
        .eq('id', 1)
        .single();
      
      if (error) throw error;
      
      if (data) {
        setFooterData({
          company_name: data.company_name,
          company_tagline: data.company_tagline,
          company_description: data.company_description,
          instagram_url: data.instagram_url,
          facebook_url: data.facebook_url,
          address: data.address,
          phone: data.phone,
          email: data.email,
          whatsapp_message: data.whatsapp_message || 'Halo TailorJogja, saya ingin bertanya tentang layanan konveksi.',
          services: typeof data.services === 'string' ? JSON.parse(data.services) : data.services
        });
      }
      
      setMessage('Data berhasil dimuat');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage('Error loading data: ' + errorMessage);
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save data ke Supabase
  const saveFooterData = async (): Promise<void> => {
    setSaving(true);
    try {
      // Validasi data
      if (!footerData.company_name || !footerData.email || !footerData.phone) {
        throw new Error('Nama perusahaan, email, dan telepon wajib diisi');
      }

      const { error } = await supabase
        .from('footer_settings')
        .upsert({
          id: 1,
          company_name: footerData.company_name,
          company_tagline: footerData.company_tagline,
          company_description: footerData.company_description,
          instagram_url: footerData.instagram_url,
          facebook_url: footerData.facebook_url,
          address: footerData.address,
          phone: footerData.phone,
          email: footerData.email,
          whatsapp_message: footerData.whatsapp_message,
          services: JSON.stringify(footerData.services),
          updated_at: new Date().toISOString()
        });
      
      if (error) throw error;
      
      setMessage('✓ Data berhasil disimpan!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage('✗ Error: ' + errorMessage);
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleServiceChange = (index: number, value: string): void => {
    const newServices = [...footerData.services];
    newServices[index] = value;
    setFooterData({ ...footerData, services: newServices });
  };

  const addService = (): void => {
    setFooterData({
      ...footerData,
      services: [...footerData.services, '']
    });
  };

  const removeService = (index: number): void => {
    const newServices = footerData.services.filter((_, i) => i !== index);
    setFooterData({ ...footerData, services: newServices });
  };

  const updateField = <K extends keyof FooterData>(
    field: K,
    value: FooterData[K]
  ): void => {
    setFooterData({ ...footerData, [field]: value });
  };

  useEffect(() => {
    loadFooterData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigateTo('admin')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft size={18} />
                Kembali
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Footer Editor</h1>
                <p className="text-gray-600">Kelola informasi footer website TailorJogja</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={loadFooterData}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                Refresh
              </button>
              <button
                onClick={saveFooterData}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8941F] transition-colors disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </div>
          
          {message && (
            <div className={`p-3 rounded-lg ${
              message.includes('✓') ? 'bg-green-50 text-green-700' : 
              message.includes('✗') ? 'bg-red-50 text-red-700' : 
              'bg-blue-50 text-blue-700'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Informasi Perusahaan */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Informasi Perusahaan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Perusahaan
              </label>
              <input
                type="text"
                value={footerData.company_name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  updateField('company_name', e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={footerData.company_tagline}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  updateField('company_tagline', e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deskripsi
              </label>
              <textarea
                value={footerData.company_description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                  updateField('company_description', e.target.value)
                }
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Kontak */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Informasi Kontak</h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <MapPin size={16} className="text-[#D4AF37]" />
                Alamat
              </label>
              <input
                type="text"
                value={footerData.address}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  updateField('address', e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Phone size={16} className="text-[#D4AF37]" />
                  Telepon / WhatsApp
                </label>
                <input
                  type="text"
                  value={footerData.phone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    updateField('phone', e.target.value)
                  }
                  placeholder="+62 812-3456-7890"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={16} className="text-[#D4AF37]" />
                  Email
                </label>
                <input
                  type="email"
                  value={footerData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    updateField('email', e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <MessageCircle size={16} className="text-[#D4AF37]" />
                Pesan Otomatis WhatsApp
              </label>
              <textarea
                value={footerData.whatsapp_message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                  updateField('whatsapp_message', e.target.value)
                }
                rows={3}
                placeholder="Halo, saya ingin bertanya tentang..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Pesan ini akan otomatis muncul saat pelanggan klik nomor WhatsApp di footer
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Social Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Instagram size={16} className="text-[#D4AF37]" />
                Instagram URL
              </label>
              <input
                type="url"
                value={footerData.instagram_url}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  updateField('instagram_url', e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Facebook size={16} className="text-[#D4AF37]" />
                Facebook URL
              </label>
              <input
                type="url"
                value={footerData.facebook_url}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  updateField('facebook_url', e.target.value)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Layanan */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Daftar Layanan</h2>
            <button
              onClick={addService}
              className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8941F] transition-colors text-sm"
            >
              + Tambah Layanan
            </button>
          </div>
          <div className="space-y-3">
            {footerData.services.map((service: string, index: number) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={service}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    handleServiceChange(index, e.target.value)
                  }
                  placeholder={`Layanan ${index + 1}`}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                />
                <button
                  onClick={() => removeService(index)}
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Preview Footer</h2>
          <div className="bg-[#0A1F44] text-white p-8 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-lg flex items-center justify-center font-bold text-[#0A1F44]">
                    {footerData.company_name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{footerData.company_name}</div>
                    <div className="text-xs text-[#D4AF37]">{footerData.company_tagline}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-300 mb-4">{footerData.company_description}</p>
                <div className="flex space-x-3">
                  <a href={footerData.instagram_url} className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <Instagram size={18} />
                  </a>
                  <a href={footerData.facebook_url} className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <Facebook size={18} />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[#D4AF37] mb-4">Navigasi</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>Beranda</li>
                  <li>Layanan</li>
                  <li>Portofolio</li>
                  <li>Tentang Kami</li>
                  <li>Kontak</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-[#D4AF37] mb-4">Layanan</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  {footerData.services.map((service: string, index: number) => (
                    <li key={index}>{service}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-[#D4AF37] mb-4">Kontak</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start space-x-2">
                    <MapPin size={16} className="text-[#D4AF37] mt-1" />
                    <span>{footerData.address}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone size={16} className="text-[#D4AF37]" />
                    <span>{footerData.phone}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Mail size={16} className="text-[#D4AF37]" />
                    <span>{footerData.email}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}