import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";

export default function AdminAbout() {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [about, setAbout] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAbout();
  }, []);

  const loadAbout = async () => {
    try {
      console.log('🔄 Loading about data for admin...');
      
      const { data, error } = await supabase
        .from("about")
        .select("*")
        .limit(1)
        .single();

      if (error) {
        console.error('❌ Error loading about:', error);
        setError('Gagal memuat data: ' + error.message);
        setLoading(false);
        return;
      }

      console.log('✅ About data loaded:', data);
      setAbout(data);
      setError(null);
    } catch (err: any) {
      console.error('❌ Exception loading about:', err);
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const saveAbout = async () => {
    if (!about || !about.id) {
      alert("❌ Data tidak valid!");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      console.log('💾 Saving about data...');

      const { error } = await supabase
        .from("about")
        .update({
          hero_title: about.hero_title,
          hero_subtitle: about.hero_subtitle,
          vision: about.vision,
          description1: about.description1,
          description2: about.description2,
          description3: about.description3,
          stats: about.stats,
          values: about.values,
          team: about.team,
          timeline: about.timeline,
          updated_at: new Date().toISOString(),
        })
        .eq("id", about.id);

      if (error) {
        console.error('❌ Error saving:', error);
        alert("❌ Gagal menyimpan: " + error.message);
        setError(error.message);
      } else {
        console.log('✅ Data saved successfully');
        alert("✅ Berhasil disimpan!");
        // Reload data to confirm
        await loadAbout();
      }
    } catch (err: any) {
      console.error('❌ Exception saving:', err);
      alert("❌ Error: " + err.message);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Helper functions untuk edit arrays
  const updateArrayItem = (arrayName: string, index: number, field: string, value: any) => {
    const newArray = [...about[arrayName]];
    newArray[index] = { ...newArray[index], [field]: value };
    setAbout({ ...about, [arrayName]: newArray });
  };

  const addArrayItem = (arrayName: string, newItem: any) => {
    setAbout({ ...about, [arrayName]: [...about[arrayName], newItem] });
  };

  const removeArrayItem = (arrayName: string, index: number) => {
    const newArray = about[arrayName].filter((_: any, i: number) => i !== index);
    setAbout({ ...about, [arrayName]: newArray });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-white text-lg">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (!about) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] flex items-center justify-center">
        <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-md">
          {error ? (
            <>
              <div className="text-6xl mb-4">⚠️</div>
              <h2 className="text-2xl font-bold text-red-400 mb-4">Error</h2>
              <p className="text-white/80 mb-6">{error}</p>
              <div className="space-y-3">
                <button
                  onClick={loadAbout}
                  className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  🔄 Coba Lagi
                </button>
                <button
                  onClick={() => navigateTo("admin")}
                  className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-lg transition-all"
                >
                  ← Kembali ke Admin
                </button>
              </div>
              <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-left">
                <p className="text-yellow-400 text-sm font-semibold mb-2">💡 Troubleshooting:</p>
                <ul className="text-yellow-300/80 text-xs space-y-1">
                  <li>• Pastikan tabel 'about' sudah dibuat di Supabase</li>
                  <li>• Jalankan SQL script untuk insert data awal</li>
                  <li>• Cek kredensial Supabase di file .env</li>
                  <li>• Pastikan RLS policy sudah di-setup dengan benar</li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">📋</div>
              <h2 className="text-xl font-bold text-white mb-4">Data Tidak Ditemukan</h2>
              <p className="text-white/60 text-sm mb-6">
                Silakan jalankan SQL script untuk membuat data awal
              </p>
              <button
                onClick={() => navigateTo("admin")}
                className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-6 py-3 rounded-lg font-semibold transition-all"
              >
                ← Kembali ke Admin
              </button>
            </>
          )}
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
          <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">
            Edit Halaman Tentang Kami
          </h1>
          <p className="text-white/60 text-sm">
            Kelola informasi perusahaan dan profil TailorJogja
          </p>
        </div>

        {/* Form Container */}
        <div className="space-y-6">
          
          {/* Hero Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-4 flex items-center gap-2">
              🎯 Hero Section
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Judul Hero
                </label>
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  placeholder="Contoh: Tentang TailorJogja"
                  value={about.hero_title}
                  onChange={(e) => setAbout({ ...about, hero_title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Subjudul Hero
                </label>
                <textarea
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                  placeholder="Deskripsi singkat di bawah judul"
                  value={about.hero_subtitle}
                  onChange={(e) => setAbout({ ...about, hero_subtitle: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Vision & Description */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-4 flex items-center gap-2">
              📝 Visi & Deskripsi
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Visi Perusahaan
                </label>
                <input
                  type="text"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  placeholder="Visi perusahaan"
                  value={about.vision}
                  onChange={(e) => setAbout({ ...about, vision: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Deskripsi Paragraf 1
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                  value={about.description1}
                  onChange={(e) => setAbout({ ...about, description1: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Deskripsi Paragraf 2
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                  value={about.description2}
                  onChange={(e) => setAbout({ ...about, description2: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Deskripsi Paragraf 3
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                  value={about.description3}
                  onChange={(e) => setAbout({ ...about, description3: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-2">
                📊 Statistik Perusahaan
              </h2>
              <button
                onClick={() => addArrayItem('stats', { value: '', label: '' })}
                className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg text-sm transition-all"
              >
                + Tambah Statistik
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {about.stats?.map((stat: any, index: number) => (
                <div key={index} className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-sm font-semibold">Stat #{index + 1}</span>
                    <button
                      onClick={() => removeArrayItem('stats', index)}
                      className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-400 px-3 py-1 rounded-lg text-sm transition-all"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Nilai Statistik</label>
                      <input
                        type="text"
                        placeholder="Contoh: 10+ atau 5000+"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all text-center text-2xl font-bold"
                        value={stat.value}
                        onChange={(e) => updateArrayItem('stats', index, 'value', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Label/Keterangan</label>
                      <input
                        type="text"
                        placeholder="Contoh: Tahun Pengalaman"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                        value={stat.label}
                        onChange={(e) => updateArrayItem('stats', index, 'label', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-2">
                💎 Nilai-Nilai
              </h2>
              <button
                onClick={() => addArrayItem('values', { title: '', desc: '', icon: 'Award' })}
                className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg text-sm transition-all"
              >
                + Tambah Nilai
              </button>
            </div>

            <div className="space-y-6">
              {about.values?.map((value: any, index: number) => (
                <div key={index} className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-sm font-semibold">Nilai #{index + 1}</span>
                    <button
                      onClick={() => removeArrayItem('values', index)}
                      className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-400 px-3 py-1 rounded-lg text-sm transition-all"
                    >
                      🗑️ Hapus
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Judul Nilai</label>
                      <input
                        type="text"
                        placeholder="Contoh: Kualitas Premium"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                        value={value.title}
                        onChange={(e) => updateArrayItem('values', index, 'title', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Deskripsi</label>
                      <textarea
                        rows={3}
                        placeholder="Jelaskan nilai perusahaan ini..."
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                        value={value.desc}
                        onChange={(e) => updateArrayItem('values', index, 'desc', e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Pilih Icon</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                          { value: 'Award', label: '🏆 Award', desc: 'Trophy/Penghargaan' },
                          { value: 'Heart', label: '❤️ Heart', desc: 'Cinta/Kasih' },
                          { value: 'Zap', label: '⚡ Zap', desc: 'Petir/Energi' },
                          { value: 'Users', label: '👥 Users', desc: 'Tim/Kelompok' },
                          { value: 'Target', label: '🎯 Target', desc: 'Sasaran/Tujuan' },
                          { value: 'TrendingUp', label: '📈 TrendingUp', desc: 'Pertumbuhan' },
                        ].map((iconOption) => (
                          <button
                            key={iconOption.value}
                            type="button"
                            onClick={() => updateArrayItem('values', index, 'icon', iconOption.value)}
                            className={`p-3 rounded-lg border-2 transition-all text-left ${
                              value.icon === iconOption.value
                                ? 'bg-[#D4AF37]/20 border-[#D4AF37] shadow-lg'
                                : 'bg-white/5 border-white/20 hover:border-white/40'
                            }`}
                          >
                            <div className="text-lg mb-1">{iconOption.label}</div>
                            <div className="text-xs text-white/60">{iconOption.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-2">
                👥 Tim Profesional
              </h2>
              <button
                onClick={() => addArrayItem('team', { name: '', role: '', image: '', desc: '' })}
                className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg text-sm transition-all"
              >
                + Tambah Anggota Tim
              </button>
            </div>

            <div className="space-y-6">
              {about.team?.map((member: any, index: number) => (
                <div key={index} className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-sm font-semibold">Anggota Tim #{index + 1}</span>
                    <button
                      onClick={() => removeArrayItem('team', index)}
                      className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-400 px-3 py-1 rounded-lg text-sm transition-all"
                    >
                      🗑️ Hapus
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/70 text-xs font-medium mb-2">Nama Lengkap</label>
                        <input
                          type="text"
                          placeholder="Contoh: Budi Setiawan"
                          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                          value={member.name}
                          onChange={(e) => updateArrayItem('team', index, 'name', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-xs font-medium mb-2">Posisi/Jabatan</label>
                        <input
                          type="text"
                          placeholder="Contoh: Founder & CEO"
                          className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                          value={member.role}
                          onChange={(e) => updateArrayItem('team', index, 'role', e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">URL Foto</label>
                      <input
                        type="text"
                        placeholder="https://example.com/photo.jpg"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                        value={member.image}
                        onChange={(e) => updateArrayItem('team', index, 'image', e.target.value)}
                      />
                      {member.image && (
                        <div className="mt-2">
                          <img src={member.image} alt="Preview" className="w-20 h-20 object-cover rounded-lg border border-white/20" />
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Deskripsi Singkat</label>
                      <textarea
                        rows={2}
                        placeholder="Pengalaman dan keahlian..."
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                        value={member.desc}
                        onChange={(e) => updateArrayItem('team', index, 'desc', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-2">
                📅 Timeline Perusahaan
              </h2>
              <button
                onClick={() => addArrayItem('timeline', { year: '', event: '' })}
                className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg text-sm transition-all"
              >
                + Tambah Event
              </button>
            </div>

            <div className="space-y-6">
              {about.timeline?.map((item: any, index: number) => (
                <div key={index} className="bg-white/5 p-5 rounded-xl border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-sm font-semibold">Event #{index + 1}</span>
                    <button
                      onClick={() => removeArrayItem('timeline', index)}
                      className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 text-red-400 px-3 py-1 rounded-lg text-sm transition-all"
                    >
                      🗑️ Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-white/70 text-xs font-medium mb-2">Tahun</label>
                      <input
                        type="text"
                        placeholder="2013"
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all text-center text-lg font-bold"
                        value={item.year}
                        onChange={(e) => updateArrayItem('timeline', index, 'year', e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block text-white/70 text-xs font-medium mb-2">Event / Pencapaian</label>
                      <textarea
                        rows={2}
                        placeholder="Jelaskan pencapaian atau event penting di tahun ini..."
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                        value={item.event}
                        onChange={(e) => updateArrayItem('timeline', index, 'event', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
            <button
              onClick={saveAbout}
              disabled={saving}
              className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#0A1F44]"></div>
                  Menyimpan Perubahan...
                </>
              ) : (
                <>
                  💾 Simpan Semua Perubahan
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-white/40 text-sm">
          <p>Pastikan semua informasi sudah benar sebelum menyimpan</p>
          <p className="mt-2 text-xs">Terakhir diupdate: {about.updated_at ? new Date(about.updated_at).toLocaleString('id-ID') : '-'}</p>
        </div>

      </div>
    </div>
  );
}