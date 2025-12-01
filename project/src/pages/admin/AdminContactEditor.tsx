import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";
import { MapPin, Phone, Mail, Clock, Plus, Trash2 } from "lucide-react";

type FAQ = {
  id?: number;
  question: string;
  answer: string;
  display_order: number;
  is_active: boolean;
};

export default function AdminContactEditor() {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [contactInfo, setContactInfo] = useState<any>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);

    // Load contact info
    const { data: contactData } = await supabase
      .from("contact_info")
      .select("*")
      .limit(1)
      .single();

    if (contactData) setContactInfo(contactData);

    // Load FAQs
    const { data: faqData } = await supabase
      .from("contact_faqs")
      .select("*")
      .order("display_order", { ascending: true });

    if (faqData) setFaqs(faqData);

    setLoading(false);
  };

  const saveContactInfo = async () => {
    setSaving(true);

    const { error } = await supabase
      .from("contact_info")
      .update({
        hero_title: contactInfo.hero_title,
        hero_subtitle: contactInfo.hero_subtitle,
        address: contactInfo.address,
        phone_1: contactInfo.phone_1,
        phone_2: contactInfo.phone_2,
        email_1: contactInfo.email_1,
        email_2: contactInfo.email_2,
        working_hours_weekday: contactInfo.working_hours_weekday,
        working_hours_saturday: contactInfo.working_hours_saturday,
        working_hours_sunday: contactInfo.working_hours_sunday,
        whatsapp_number: contactInfo.whatsapp_number,
        whatsapp_consultation_text: contactInfo.whatsapp_consultation_text,
        maps_embed_url: contactInfo.maps_embed_url,
      })
      .eq("id", contactInfo.id);

    if (!error) {
      alert("Informasi kontak berhasil disimpan!");
    }

    setSaving(false);
  };

  const saveFAQs = async () => {
    setSaving(true);

    // Update existing FAQs
    for (const faq of faqs) {
      if (faq.id) {
        await supabase
          .from("contact_faqs")
          .update({
            question: faq.question,
            answer: faq.answer,
            display_order: faq.display_order,
            is_active: faq.is_active,
          })
          .eq("id", faq.id);
      } else {
        // Insert new FAQ
        await supabase.from("contact_faqs").insert([faq]);
      }
    }

    setSaving(false);
    alert("FAQ berhasil disimpan!");
    loadData();
  };

  const addFAQ = () => {
    setFaqs([
      ...faqs,
      {
        question: "",
        answer: "",
        display_order: faqs.length + 1,
        is_active: true,
      },
    ]);
  };

  const updateFAQ = (index: number, field: keyof FAQ, value: any) => {
    const newFaqs = [...faqs];
    newFaqs[index] = { ...newFaqs[index], [field]: value };
    setFaqs(newFaqs);
  };

  const deleteFAQ = async (index: number) => {
    const faq = faqs[index];
    
    if (faq.id) {
      if (!confirm("Yakin ingin menghapus FAQ ini?")) return;
      
      await supabase.from("contact_faqs").delete().eq("id", faq.id);
    }
    
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-white text-lg">Memuat data kontak...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 mb-4">
            <button 
              onClick={() => navigateTo("admin")}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 text-sm flex items-center gap-2"
            >
              ← Kembali
            </button>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">Edit Halaman Kontak</h1>
          <p className="text-white/60 text-sm">Kelola informasi kontak, jam operasional, maps, dan FAQ</p>
        </div>

        {/* Hero Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
            🎯 Hero Section
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Judul Hero</label>
              <input
                type="text"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                value={contactInfo.hero_title}
                onChange={(e) => setContactInfo({ ...contactInfo, hero_title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Subjudul Hero</label>
              <textarea
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                value={contactInfo.hero_subtitle}
                onChange={(e) => setContactInfo({ ...contactInfo, hero_subtitle: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
            📞 Informasi Kontak
          </h2>
          
          <div className="space-y-6">
            {/* Address */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                <MapPin size={16} /> Alamat Workshop
              </label>
              <textarea
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                value={contactInfo.address}
                onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
              />
            </div>

            {/* Phones */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                  <Phone size={16} /> Telepon 1
                </label>
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={contactInfo.phone_1}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone_1: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                  <Phone size={16} /> Telepon 2
                </label>
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={contactInfo.phone_2}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone_2: e.target.value })}
                />
              </div>
            </div>

            {/* Emails */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                  <Mail size={16} /> Email 1
                </label>
                <input
                  type="email"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={contactInfo.email_1}
                  onChange={(e) => setContactInfo({ ...contactInfo, email_1: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 flex items-center gap-2">
                  <Mail size={16} /> Email 2
                </label>
                <input
                  type="email"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={contactInfo.email_2}
                  onChange={(e) => setContactInfo({ ...contactInfo, email_2: e.target.value })}
                />
              </div>
            </div>

            {/* Working Hours */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-3 flex items-center gap-2">
                <Clock size={16} /> Jam Operasional
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  placeholder="Senin - Jumat"
                  value={contactInfo.working_hours_weekday}
                  onChange={(e) => setContactInfo({ ...contactInfo, working_hours_weekday: e.target.value })}
                />
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  placeholder="Sabtu"
                  value={contactInfo.working_hours_saturday}
                  onChange={(e) => setContactInfo({ ...contactInfo, working_hours_saturday: e.target.value })}
                />
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  placeholder="Minggu & Libur"
                  value={contactInfo.working_hours_sunday}
                  onChange={(e) => setContactInfo({ ...contactInfo, working_hours_sunday: e.target.value })}
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">WhatsApp Number (Format: 628xxx)</label>
              <input
                type="text"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                value={contactInfo.whatsapp_number}
                onChange={(e) => setContactInfo({ ...contactInfo, whatsapp_number: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">Teks Konsultasi WhatsApp</label>
              <textarea
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                value={contactInfo.whatsapp_consultation_text}
                onChange={(e) => setContactInfo({ ...contactInfo, whatsapp_consultation_text: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <h2 className="text-2xl font-bold text-[#D4AF37] mb-6 flex items-center gap-2">
            🗺️ Google Maps
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Google Maps Embed URL
              </label>
              <textarea
                rows={4}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none font-mono text-sm"
                placeholder="https://www.google.com/maps/embed?pb=..."
                value={contactInfo.maps_embed_url}
                onChange={(e) => setContactInfo({ ...contactInfo, maps_embed_url: e.target.value })}
              />
              <div className="mt-2 space-y-2">
                <p className="text-white/40 text-xs">
                  💡 <strong>Cara mendapatkan URL Embed yang BENAR:</strong>
                </p>
                <ol className="text-white/40 text-xs space-y-1.5 ml-4 list-decimal">
                  <li>Buka <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] underline hover:text-[#B8941F]">Google Maps</a></li>
                  <li>Cari lokasi workshop Anda</li>
                  <li>Klik tombol <strong>"Share"</strong></li>
                  <li>Pilih tab <strong>"Embed a map"</strong></li>
                  <li>Klik <strong>"COPY HTML"</strong></li>
                  <li><strong>Copy HANYA bagian URL-nya</strong> (yang ada di dalam src="...")</li>
                  <li>Paste URL tersebut ke field di atas</li>
                </ol>
                
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg p-4 mt-4 space-y-3">
                  <div>
                    <p className="text-[#D4AF37] text-xs font-semibold mb-1.5 flex items-center gap-2">
                      ✅ Contoh URL yang BENAR:
                    </p>
                    <div className="bg-green-500/10 border border-green-500/30 rounded p-2">
                      <p className="text-green-300 text-[10px] font-mono break-all">
                        https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126646...
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-red-400 text-xs font-semibold mb-1.5 flex items-center gap-2">
                      ❌ Contoh URL yang SALAH:
                    </p>
                    <div className="space-y-1.5">
                      <div className="bg-red-500/10 border border-red-500/30 rounded p-2">
                        <p className="text-red-300 text-[10px] font-mono break-all">
                          https://maps.app.goo.gl/xPczhrFrxLAkUCG66
                        </p>
                        <p className="text-red-200/60 text-[9px] mt-1">❌ Ini URL shortlink</p>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded p-2">
                        <p className="text-red-300 text-[10px] font-mono break-all">
                          https://www.google.com/maps/place/Yogyakarta/@-7.797068...
                        </p>
                        <p className="text-red-200/60 text-[9px] mt-1">❌ Ini URL biasa</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Preview Map
              </label>
              {(() => {
                const url = contactInfo.maps_embed_url?.trim() || '';
                
                if (!url) {
                  return (
                    <div className="bg-white/5 border border-white/20 rounded-xl p-8 text-center">
                      <div className="text-5xl mb-4">🗺️</div>
                      <p className="text-white/60 text-sm">
                        Masukkan URL Google Maps Embed di atas untuk melihat preview
                      </p>
                    </div>
                  );
                }
                
                if (url.includes('google.com/maps/embed?pb=')) {
                  return (
                    <div className="space-y-3">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-center gap-2">
                        <span className="text-green-400 text-xl">✓</span>
                        <p className="text-green-300 text-sm font-medium">URL Valid! Map berhasil dimuat</p>
                      </div>
                      <div className="rounded-xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-2xl">
                        <iframe
                          src={url}
                          width="100%"
                          height="400"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Map Preview"
                        />
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
                      <div className="text-4xl mb-3">⚠️</div>
                      <p className="text-red-300 font-medium mb-2">URL Tidak Valid untuk Embed!</p>
                      <p className="text-red-200/80 text-sm mb-3">
                        URL harus mengandung <code className="bg-red-500/20 px-2 py-1 rounded">google.com/maps/embed?pb=</code>
                      </p>
                      
                      <div className="bg-red-500/20 rounded-lg p-4 text-left">
                        <p className="text-red-200 text-xs font-semibold mb-2">URL Anda saat ini:</p>
                        <p className="text-red-100/60 text-xs font-mono break-all bg-black/20 p-2 rounded">
                          {url.substring(0, 100)}{url.length > 100 ? '...' : ''}
                        </p>
                      </div>

                      <div className="mt-4 text-left">
                        <p className="text-red-200 text-xs font-semibold mb-2">Contoh URL yang BENAR:</p>
                        <p className="text-green-300 text-xs font-mono break-all bg-black/20 p-2 rounded">
                          https://www.google.com/maps/embed?pb=!1m18!1m12!1m3...
                        </p>
                      </div>

                      <div className="mt-4">
                        <a
                          href="https://www.google.com/maps"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                        >
                          🗺️ Buka Google Maps
                        </a>
                      </div>
                    </div>
                  );
                }
              })()}
            </div>
          </div>

          <button
            onClick={saveContactInfo}
            disabled={saving}
            className="w-full mt-6 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#0A1F44]"></div>
                Menyimpan...
              </>
            ) : (
              "💾 Simpan Informasi Kontak"
            )}
          </button>
        </div>

        {/* FAQs */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-2">
              ❓ FAQ - Pertanyaan Umum
            </h2>
            <button
              onClick={addFAQ}
              className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-4 py-2 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 text-sm"
            >
              <Plus size={16} /> Tambah FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[#D4AF37] font-bold text-sm">FAQ #{index + 1}</span>
                  <button
                    onClick={() => deleteFAQ(index)}
                    className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 p-2 rounded-lg transition-all duration-300"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1">Pertanyaan</label>
                    <input
                      type="text"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                      placeholder="Masukkan pertanyaan"
                      value={faq.question}
                      onChange={(e) => updateFAQ(index, "question", e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1">Jawaban</label>
                    <textarea
                      rows={3}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                      placeholder="Masukkan jawaban"
                      value={faq.answer}
                      onChange={(e) => updateFAQ(index, "answer", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}

            {faqs.length === 0 && (
              <div className="text-center py-8 text-white/40">
                Belum ada FAQ. Klik "Tambah FAQ" untuk menambahkan.
              </div>
            )}
          </div>

          <button
            onClick={saveFAQs}
            disabled={saving || faqs.length === 0}
            className="w-full mt-6 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#0A1F44]"></div>
                Menyimpan...
              </>
            ) : (
              "💾 Simpan FAQ"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}