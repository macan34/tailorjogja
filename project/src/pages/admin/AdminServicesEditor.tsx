import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type ServiceItem = {
  id: number;
  title: string;
  description: string;
  icon: string;
  image_url: string;
};

export default function AdminServicesEditor(): JSX.Element {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  // ============================================================
  // 🔹 LOAD DATA DARI DATABASE
  // ============================================================
  async function loadServices() {
    setLoading(true);
    const { data, error } = await supabase.from("services").select("*");

    if (error) {
      console.error(error);
      alert("Gagal memuat data services");
    } else {
      setServices(data);
    }

    setLoading(false);
  }

  // ============================================================
  // 🔹 FUNGSI UPLOAD GAMBAR KE STORAGE
  // ============================================================
  async function uploadImageAndGetUrl(file: File) {
    try {
      const ext = file.name.split(".").pop();
      const fileName = `service_${Date.now()}.${ext}`;

      setUploading(true);

      const { error: uploadErr } = await supabase.storage
        .from("services")
        .upload(fileName, file);

      if (uploadErr) throw uploadErr;

      const { data: urlData } = supabase.storage
        .from("services")
        .getPublicUrl(fileName);

      return urlData.publicUrl;
    } catch (err) {
      console.error("Upload error:", err);
      alert("Gagal upload gambar");
      return null;
    } finally {
      setUploading(false);
    }
  }

  // ============================================================
  // 🔹 UPDATE FIELD SERVICE
  // ============================================================
  function updateServiceField(
    id: number,
    field: keyof ServiceItem,
    value: any
  ) {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  }

  // ============================================================
  // 🔹 SIMPAN SEMUA PERUBAHAN
  // ============================================================
  async function saveAll() {
    setSaving(true);

    for (const service of services) {
      const { error } = await supabase
        .from("services")
        .update({
          title: service.title,
          description: service.description,
          icon: service.icon,
          image_url: service.image_url,
        })
        .eq("id", service.id);

      if (error) console.error("Update error:", error);
    }

    setSaving(false);
    alert("Semua perubahan berhasil disimpan!");
  }

  // ============================================================
  // 🔹 TAMBAH SERVICE BARU
  // ============================================================
  async function addService() {
    const { data, error } = await supabase
      .from("services")
      .insert([
        {
          title: "Judul Baru",
          description: "",
          icon: "",
          image_url: "",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error(error);
      alert("Gagal menambah service");
      return;
    }

    setServices((prev) => [...prev, data]);
  }

  // ============================================================
  // 🔹 HAPUS SERVICE
  // ============================================================
  async function deleteService(id: number) {
    if (!confirm("Yakin ingin menghapus item ini?")) return;

    const { error } = await supabase.from("services").delete().eq("id", id);

    if (error) {
      console.error(error);
      alert("Gagal menghapus data");
      return;
    }

    setServices((prev) => prev.filter((s) => s.id !== id));
  }

  // ============================================================
  // 🔹 TAMPILAN UI
  // ============================================================
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-white text-lg">Memuat data layanan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">Edit Layanan</h1>
              <p className="text-white/60 text-sm">Kelola semua layanan konveksi TailorJogja</p>
            </div>
            <button
              onClick={addService}
              className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-6 py-3 rounded-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span className="text-xl">+</span> Tambah Layanan
            </button>
          </div>
        </div>

        {/* Service Cards */}
        <div className="space-y-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl hover:border-[#D4AF37]/30 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-[#D4AF37] font-bold text-lg">Layanan #{index + 1}</h3>
                <button
                  onClick={() => deleteService(service.id)}
                  className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium"
                >
                  🗑️ Hapus
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column - Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Judul Layanan
                    </label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) =>
                        updateServiceField(service.id, "title", e.target.value)
                      }
                      placeholder="Masukkan judul layanan"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Deskripsi
                    </label>
                    <textarea
                      value={service.description}
                      onChange={(e) =>
                        updateServiceField(service.id, "description", e.target.value)
                      }
                      placeholder="Masukkan deskripsi layanan"
                      rows={4}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Icon Class
                    </label>
                    <input
                      type="text"
                      value={service.icon}
                      onChange={(e) =>
                        updateServiceField(service.id, "icon", e.target.value)
                      }
                      placeholder="Contoh: fas fa-tshirt"
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    />
                  </div>
                </div>

                {/* Right Column - Image Upload */}
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Gambar Layanan
                  </label>
                  
                  {service.image_url && (
                    <div className="mb-4 rounded-xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-lg">
                      <img
                        src={service.image_url}
                        alt={service.title}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  )}

                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        if (!e.target.files) return;
                        const url = await uploadImageAndGetUrl(e.target.files[0]);
                        if (url) updateServiceField(service.id, "image_url", url);
                      }}
                      disabled={uploading}
                      className="w-full bg-white/10 border-2 border-dashed border-white/30 rounded-lg px-4 py-6 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-[#0A1F44] hover:file:bg-[#B8941F] file:cursor-pointer cursor-pointer transition-all"
                    />
                    {uploading && (
                      <div className="absolute inset-0 bg-[#0A1F44]/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#D4AF37] mx-auto mb-2"></div>
                          <p className="text-white text-sm">Uploading...</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-xl">
          <button
            disabled={saving || uploading}
            onClick={saveAll}
            className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#0A1F44]"></div>
                Menyimpan Perubahan...
              </>
            ) : (
              <>
                <span>💾</span> Simpan Semua Perubahan
              </>
            )}
          </button>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-white/40 text-sm">
          <p>Total {services.length} layanan • Klik "Simpan Semua Perubahan" setelah selesai mengedit</p>
        </div>

      </div>
    </div>
  );
}