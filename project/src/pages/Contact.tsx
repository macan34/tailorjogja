import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    quantity: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load data dari database
  useEffect(() => {
    loadContactData();
  }, []);

  const loadContactData = async () => {
    setLoading(true);
    
    // Load contact info
    const { data: contact } = await supabase
      .from('contact_info')
      .select('*')
      .limit(1)
      .single();
    
    if (contact) setContactInfo(contact);

    // Load FAQs
    const { data: faqData } = await supabase
      .from('contact_faqs')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (faqData) setFaqs(faqData);

    // Load Services untuk dropdown
    const { data: servicesData } = await supabase
      .from('services')
      .select('id, title')
      .order('id', { ascending: true });
    
    if (servicesData) setServices(servicesData);

    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `
*Pemesanan Baru dari Website*

Nama: ${formData.name}
Email: ${formData.email}
No. HP: ${formData.phone}
Layanan: ${formData.service}
Jumlah: ${formData.quantity} pcs
Pesan: ${formData.message}
    `.trim();

    const phoneNumber = contactInfo?.whatsapp_number || '6281234567890';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');

    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        quantity: '',
        message: '',
      });
      setIsSubmitted(false);
    }, 3000);
  };

  // Handler untuk Chat via WhatsApp dengan teks otomatis
  const handleWhatsAppConsultation = () => {
    const message = contactInfo?.whatsapp_consultation_text || 'Halo, saya ingin berkonsultasi mengenai layanan konveksi.';
    const phoneNumber = contactInfo?.whatsapp_number || '6281234567890';
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat informasi kontak...</p>
        </div>
      </div>
    );
  }

  if (!contactInfo) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-gray-600">Data kontak tidak tersedia</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{contactInfo.hero_title}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {contactInfo.hero_subtitle}
          </p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column - Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Informasi Kontak</h2>
              <p className="text-gray-600 mb-8">
                Hubungi kami melalui berbagai channel yang tersedia. Tim kami siap melayani Anda dengan cepat dan profesional.
              </p>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A1F44] mb-1">Alamat Workshop</h3>
                    <p className="text-gray-600 whitespace-pre-line">{contactInfo.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A1F44] mb-1">Telepon & WhatsApp</h3>
                  <div className="space-y-1">
                      <a 
                        href={`https://wa.me/${contactInfo.phone_1.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-[#D4AF37] transition-colors block hover:underline"
                      >
                        {contactInfo.phone_1}
                      </a>
                      {contactInfo.phone_2 && (
                        <a 
                          href={`https://wa.me/${contactInfo.phone_2.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-[#D4AF37] transition-colors block hover:underline"
                        >
                          {contactInfo.phone_2}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A1F44] mb-1">Email</h3>
                    <div className="space-y-1">
                      <a 
                        href={`mailto:${contactInfo.email_1}`}
                        className="text-gray-600 hover:text-[#D4AF37] transition-colors block hover:underline"
                      >
                        {contactInfo.email_1}
                      </a>
                      {contactInfo.email_2 && (
                        <a 
                          href={`mailto:${contactInfo.email_2}`}
                          className="text-gray-600 hover:text-[#D4AF37] transition-colors block hover:underline"
                        >
                          {contactInfo.email_2}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A1F44] mb-1">Jam Operasional</h3>
                    <p className="text-gray-600">
                      {contactInfo.working_hours_weekday}
                      <br />
                      {contactInfo.working_hours_saturday}
                      <br />
                      {contactInfo.working_hours_sunday}
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Consultation Box */}
              {contactInfo.whatsapp_consultation_text && (
                <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-semibold text-[#0A1F44] mb-3">Layanan Konsultasi Gratis</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {contactInfo.whatsapp_consultation_text}
                  </p>
                  <button
                    onClick={handleWhatsAppConsultation}
                    className="inline-flex items-center space-x-2 text-[#D4AF37] font-semibold hover:text-[#B8941F] transition-colors"
                  >
                    <span>Chat via WhatsApp</span>
                    <span>→</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Column - Order Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 shadow-lg">
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-6">Form Pemesanan</h2>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#0A1F44] mb-2">Terima Kasih!</h3>
                    <p className="text-gray-600">
                      Pesan Anda akan dikirim ke WhatsApp kami. Tim kami akan segera menghubungi Anda.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                        placeholder="Masukkan nama lengkap Anda"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                        placeholder="nama@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        No. WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                        placeholder="08123456789"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Layanan yang Diinginkan *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                      >
                        <option value="">Pilih Layanan</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Jumlah Pesanan (pcs)
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                        placeholder="Contoh: 50"
                        min="1"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Pesan / Detail Pesanan *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all resize-none"
                        placeholder="Jelaskan detail kebutuhan Anda (desain, warna, bahan, deadline, dll)"
                      />
                    </div>

                    <button
                      onClick={handleSubmit}
                      className="w-full bg-[#D4AF37] text-[#0A1F44] px-6 py-4 rounded-lg font-semibold text-lg hover:bg-[#B8941F] transition-colors flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                    >
                      <span>Kirim via WhatsApp</span>
                      <Send size={20} />
                    </button>

                    <p className="text-sm text-gray-500 text-center">
                      * Wajib diisi. Pesan akan dikirim langsung ke WhatsApp kami.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      {contactInfo.maps_embed_url && contactInfo.maps_embed_url.includes('google.com/maps/embed?pb=') && (
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-[#0A1F44] mb-6 text-center">Lokasi Workshop Kami</h2>
            <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-[#D4AF37]/20">
              <iframe
                src={contactInfo.maps_embed_url}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TailorJogja Location"
              />
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-[#0A1F44] to-[#0D2557] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">FAQ - Pertanyaan Umum</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/15 transition-all"
                  >
                    <h3 className="font-semibold text-lg mb-2 text-[#D4AF37]">
                      ❓ {faq.question}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}