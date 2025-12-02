import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";
import { Plus, Trash2, Save } from "lucide-react";

type Highlight = {
  title: string;
  desc: string;
};

type Testimony = {
  name: string;
  company?: string;
  text: string;
  rating?: number;
};

type Service = {
  title: string;
  desc: string;
};

type Portfolio = {
  img: string;
  title: string;
  cat: string;
};

type OrderStep = {
  step: string;
  title: string;
  desc: string;
};

type HomeContent = {
  id: number;
  hero_title?: string | null;
  hero_subtitle?: string | null;
  hero_images?: string[] | null;
  highlights?: Highlight[] | null;
  services?: Service[] | null;
  testimonies?: Testimony[] | null;
  portfolio_items?: Portfolio[] | null;
  order_steps?: OrderStep[] | null;
  cta_title?: string | null;
  cta_subtitle?: string | null;
  cta_button?: string | null;
  contact_whatsapp?: string | null;
  whatsapp_message?: string | null;
};

export default function AdminHomeEditor(): JSX.Element {
  const { navigateTo } = useNavigation();

  const [home, setHome] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [savingField, setSavingField] = useState<string | null>(null);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("home_content")
      .select("*")
      .limit(1)
      .single();

    if (error) {
      console.error("Error loading home_content:", error);
    } else {
      setHome(data);
    }
    setLoading(false);
  };

  const updateField = async (field: keyof HomeContent, value: any) => {
    if (!home) return;
    setSavingField(String(field));

    const { error } = await supabase
      .from("home_content")
      .update({ [field]: value })
      .eq("id", home.id);

    setSavingField(null);

    if (error) {
      console.error("Error updating field", field, error);
      alert("Gagal menyimpan. Lihat console untuk detail.");
      return;
    }

    setHome((prev) => {
      if (!prev) return prev;
      return { ...prev, [field]: value } as HomeContent;
    });
  };

  // Hero Images Functions
  const addHeroImage = () => {
    const newImages = [...(home?.hero_images ?? []), ""];
    updateField("hero_images", newImages);
  };

  const updateHeroImage = (index: number, value: string) => {
    const newImages = (home?.hero_images ?? []).map((img, i) =>
      i === index ? value : img
    );
    updateField("hero_images", newImages);
  };

  const deleteHeroImage = (index: number) => {
    const newImages = (home?.hero_images ?? []).filter((_, i) => i !== index);
    updateField("hero_images", newImages);
  };

  // Highlights Functions
  const addHighlight = () => {
    const newHighlights = [...(home?.highlights ?? []), { title: "", desc: "" }];
    updateField("highlights", newHighlights);
  };

  const deleteHighlight = (index: number) => {
    const newHighlights = (home?.highlights ?? []).filter((_, i) => i !== index);
    updateField("highlights", newHighlights);
  };

  // Services Functions
  const addService = () => {
    const newServices = [...(home?.services ?? []), { title: "", desc: "" }];
    updateField("services", newServices);
  };

  const deleteService = (index: number) => {
    const newServices = (home?.services ?? []).filter((_, i) => i !== index);
    updateField("services", newServices);
  };

  // Testimonies Functions
  const addTestimony = () => {
    const newTestimonies = [...(home?.testimonies ?? []), { name: "", company: "", text: "", rating: 5 }];
    updateField("testimonies", newTestimonies);
  };

  const deleteTestimony = (index: number) => {
    const newTestimonies = (home?.testimonies ?? []).filter((_, i) => i !== index);
    updateField("testimonies", newTestimonies);
  };

  // Portfolio Functions
  const addPortfolio = () => {
    const newPortfolio = [...(home?.portfolio_items ?? []), { img: "", title: "", cat: "" }];
    updateField("portfolio_items", newPortfolio);
  };

  const deletePortfolio = (index: number) => {
    const newPortfolio = (home?.portfolio_items ?? []).filter((_, i) => i !== index);
    updateField("portfolio_items", newPortfolio);
  };

  // Order Steps Functions
  const addOrderStep = () => {
    const newSteps = [...(home?.order_steps ?? []), { step: "", title: "", desc: "" }];
    updateField("order_steps", newSteps);
  };

  const deleteOrderStep = (index: number) => {
    const newSteps = (home?.order_steps ?? []).filter((_, i) => i !== index);
    updateField("order_steps", newSteps);
  };

  if (loading) return <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center text-white">Loading...</div>;
  if (!home) return <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center text-white">No home content found.</div>;

  const inputClass = "w-full p-3 mb-3 rounded-lg bg-[#0A1F44] text-white border border-[#1a3a6b] focus:border-[#D4AF37] focus:outline-none placeholder-gray-500";
  const cardClass = "mb-6 bg-[#0D2557] p-6 rounded-xl border border-[#1a3a6b]";
  const itemCardClass = "mb-4 p-4 bg-[#0A1F44] rounded-lg border border-[#1a3a6b]";
  const buttonClass = "bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F] font-medium transition-colors";
  const deleteButtonClass = "bg-red-900/50 hover:bg-red-900 text-red-200 px-3 py-2 rounded-lg transition-colors";

  return (
    <div className="min-h-screen bg-[#0A1F44] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigateTo("admin")}
            className="text-[#D4AF37] hover:text-[#B8941F] mb-4 flex items-center gap-2 transition-colors"
          >
            ← Kembali ke Dashboard
          </button>
          <h1 className="text-3xl font-bold text-[#D4AF37] mb-2">Edit Halaman Beranda</h1>
          <p className="text-gray-400">Kelola konten halaman utama website</p>
        </div>

        {/* HERO SECTION */}
        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-[#D4AF37]">
            <span>Hero Section</span>
            {savingField === "hero_title" || savingField === "hero_subtitle" ? (
              <Save className="animate-spin text-[#D4AF37]" size={20} />
            ) : null}
          </h2>

          <label className="block mb-2 font-medium text-gray-300 text-sm">Judul Utama</label>
          <input
            className={inputClass}
            value={home.hero_title ?? ""}
            onChange={(e) => updateField("hero_title", e.target.value)}
            placeholder="Solusi Konveksi Premium untuk Setiap Kebutuhan"
          />

          <label className="block mb-2 font-medium text-gray-300 text-sm">Sub Judul</label>
          <textarea
            className={`${inputClass} h-24`}
            value={home.hero_subtitle ?? ""}
            onChange={(e) => updateField("hero_subtitle", e.target.value)}
            placeholder="Menghadirkan kualitas jahitan terbaik..."
          />

          <div className="flex justify-between items-center mb-3 mt-4">
            <label className="font-medium text-gray-300 text-sm">Hero Images (Slider)</label>
            <button onClick={addHeroImage} className={buttonClass}>
              <Plus size={16} /> Tambah Gambar
            </button>
          </div>

          {(home.hero_images ?? []).map((img, index) => (
            <div key={index} className={itemCardClass + " flex gap-3"}>
              <input
                className="flex-1 p-2 rounded-lg bg-[#0D2557] text-white border border-[#1a3a6b] focus:border-[#D4AF37] focus:outline-none"
                value={img}
                onChange={(e) => updateHeroImage(index, e.target.value)}
                placeholder="URL gambar"
              />
              <button onClick={() => deleteHeroImage(index)} className={deleteButtonClass}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* HIGHLIGHTS/FEATURES */}
        <div className={cardClass}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#D4AF37]">Fitur Unggulan</h2>
            <button onClick={addHighlight} className={buttonClass}>
              <Plus size={16} /> Tambah Fitur
            </button>
          </div>

          {(home.highlights ?? []).map((item, index) => (
            <div key={index} className={itemCardClass}>
              <div className="flex justify-between mb-3">
                <label className="font-medium text-[#D4AF37]">Fitur #{index + 1}</label>
                <button onClick={() => deleteHighlight(index)} className="text-red-400 hover:text-red-300">
                  <Trash2 size={16} />
                </button>
              </div>
              <input
                className={inputClass}
                value={item.title}
                onChange={(e) => {
                  const newData = (home.highlights ?? []).map((h, i) =>
                    i === index ? { ...h, title: e.target.value } : h
                  );
                  updateField("highlights", newData);
                }}
                placeholder="Judul fitur"
              />
              <input
                className={inputClass + " mb-0"}
                value={item.desc}
                onChange={(e) => {
                  const newData = (home.highlights ?? []).map((h, i) =>
                    i === index ? { ...h, desc: e.target.value } : h
                  );
                  updateField("highlights", newData);
                }}
                placeholder="Deskripsi fitur"
              />
            </div>
          ))}
        </div>

        {/* SERVICES */}
        <div className={cardClass}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#D4AF37]">Layanan Konveksi</h2>
            <button onClick={addService} className={buttonClass}>
              <Plus size={16} /> Tambah Layanan
            </button>
          </div>

          {(home.services ?? []).map((item, index) => (
            <div key={index} className={itemCardClass}>
              <div className="flex justify-between mb-3">
                <label className="font-medium text-[#D4AF37]">Layanan #{index + 1}</label>
                <button onClick={() => deleteService(index)} className="text-red-400 hover:text-red-300">
                  <Trash2 size={16} />
                </button>
              </div>
              <input
                className={inputClass}
                value={item.title}
                onChange={(e) => {
                  const newData = (home.services ?? []).map((s, i) =>
                    i === index ? { ...s, title: e.target.value } : s
                  );
                  updateField("services", newData);
                }}
                placeholder="Nama layanan"
              />
              <input
                className={inputClass + " mb-0"}
                value={item.desc}
                onChange={(e) => {
                  const newData = (home.services ?? []).map((s, i) =>
                    i === index ? { ...s, desc: e.target.value } : s
                  );
                  updateField("services", newData);
                }}
                placeholder="Deskripsi layanan"
              />
            </div>
          ))}
        </div>

        {/* PORTFOLIO */}
        <div className={cardClass}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#D4AF37]">Portfolio Preview</h2>
            <button onClick={addPortfolio} className={buttonClass}>
              <Plus size={16} /> Tambah Portfolio
            </button>
          </div>

          {(home.portfolio_items ?? []).map((item, index) => (
            <div key={index} className={itemCardClass}>
              <div className="flex justify-between mb-3">
                <label className="font-medium text-[#D4AF37]">Portfolio #{index + 1}</label>
                <button onClick={() => deletePortfolio(index)} className="text-red-400 hover:text-red-300">
                  <Trash2 size={16} />
                </button>
              </div>
              <input
                className={inputClass}
                value={item.img}
                onChange={(e) => {
                  const newData = (home.portfolio_items ?? []).map((p, i) =>
                    i === index ? { ...p, img: e.target.value } : p
                  );
                  updateField("portfolio_items", newData);
                }}
                placeholder="URL gambar"
              />
              <input
                className={inputClass}
                value={item.title}
                onChange={(e) => {
                  const newData = (home.portfolio_items ?? []).map((p, i) =>
                    i === index ? { ...p, title: e.target.value } : p
                  );
                  updateField("portfolio_items", newData);
                }}
                placeholder="Judul portfolio"
              />
              <input
                className={inputClass + " mb-0"}
                value={item.cat}
                onChange={(e) => {
                  const newData = (home.portfolio_items ?? []).map((p, i) =>
                    i === index ? { ...p, cat: e.target.value } : p
                  );
                  updateField("portfolio_items", newData);
                }}
                placeholder="Kategori"
              />
            </div>
          ))}
        </div>

        {/* TESTIMONI */}
        <div className={cardClass}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#D4AF37]">Testimoni</h2>
            <button onClick={addTestimony} className={buttonClass}>
              <Plus size={16} /> Tambah Testimoni
            </button>
          </div>

          {(home.testimonies ?? []).map((item, index) => (
            <div key={index} className={itemCardClass}>
              <div className="flex justify-between mb-3">
                <label className="font-medium text-[#D4AF37]">Testimoni #{index + 1}</label>
                <button onClick={() => deleteTestimony(index)} className="text-red-400 hover:text-red-300">
                  <Trash2 size={16} />
                </button>
              </div>
              <input
                className={inputClass}
                value={item.name}
                onChange={(e) => {
                  const newData = (home.testimonies ?? []).map((t, i) =>
                    i === index ? { ...t, name: e.target.value } : t
                  );
                  updateField("testimonies", newData);
                }}
                placeholder="Nama"
              />
              <input
                className={inputClass}
                value={item.company ?? ""}
                onChange={(e) => {
                  const newData = (home.testimonies ?? []).map((t, i) =>
                    i === index ? { ...t, company: e.target.value } : t
                  );
                  updateField("testimonies", newData);
                }}
                placeholder="Perusahaan"
              />
              <textarea
                className={`${inputClass} h-20`}
                value={item.text}
                onChange={(e) => {
                  const newData = (home.testimonies ?? []).map((t, i) =>
                    i === index ? { ...t, text: e.target.value } : t
                  );
                  updateField("testimonies", newData);
                }}
                placeholder="Pesan testimoni"
              />
              <input
                type="number"
                min="1"
                max="5"
                className={inputClass + " mb-0"}
                value={item.rating ?? 5}
                onChange={(e) => {
                  const newData = (home.testimonies ?? []).map((t, i) =>
                    i === index ? { ...t, rating: parseInt(e.target.value) } : t
                  );
                  updateField("testimonies", newData);
                }}
                placeholder="Rating (1-5)"
              />
            </div>
          ))}
        </div>

        {/* ORDER STEPS */}
        <div className={cardClass}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#D4AF37]">Alur Pemesanan</h2>
            <button onClick={addOrderStep} className={buttonClass}>
              <Plus size={16} /> Tambah Step
            </button>
          </div>

          {(home.order_steps ?? []).map((item, index) => (
            <div key={index} className={itemCardClass}>
              <div className="flex justify-between mb-3">
                <label className="font-medium text-[#D4AF37]">Step #{index + 1}</label>
                <button onClick={() => deleteOrderStep(index)} className="text-red-400 hover:text-red-300">
                  <Trash2 size={16} />
                </button>
              </div>
              <input
                className={inputClass}
                value={item.step}
                onChange={(e) => {
                  const newData = (home.order_steps ?? []).map((s, i) =>
                    i === index ? { ...s, step: e.target.value } : s
                  );
                  updateField("order_steps", newData);
                }}
                placeholder="Nomor step (01, 02, dll)"
              />
              <input
                className={inputClass}
                value={item.title}
                onChange={(e) => {
                  const newData = (home.order_steps ?? []).map((s, i) =>
                    i === index ? { ...s, title: e.target.value } : s
                  );
                  updateField("order_steps", newData);
                }}
                placeholder="Judul step"
              />
              <input
                className={inputClass + " mb-0"}
                value={item.desc}
                onChange={(e) => {
                  const newData = (home.order_steps ?? []).map((s, i) =>
                    i === index ? { ...s, desc: e.target.value } : s
                  );
                  updateField("order_steps", newData);
                }}
                placeholder="Deskripsi step"
              />
            </div>
          ))}
        </div>

        {/* KONTAK WHATSAPP */}
        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4 text-[#D4AF37]">Pengaturan WhatsApp</h2>

          <label className="block mb-2 font-medium text-gray-300 text-sm">Nomor WhatsApp</label>
          <input
            className={inputClass}
            value={home.contact_whatsapp ?? ""}
            onChange={(e) => updateField("contact_whatsapp", e.target.value)}
            placeholder="6281234567890"
          />

          <label className="block mb-2 font-medium text-gray-300 text-sm">Pesan Default</label>
          <textarea
            className={`${inputClass} h-24 mb-0`}
            value={home.whatsapp_message ?? ""}
            onChange={(e) => updateField("whatsapp_message", e.target.value)}
            placeholder="Halo, saya ingin konsultasi tentang konveksi"
          />
        </div>

        {/* CTA SECTION */}
        <div className={cardClass}>
          <h2 className="text-xl font-semibold mb-4 text-[#D4AF37]">Bagian CTA (Call To Action)</h2>

          <label className="block mb-2 font-medium text-gray-300 text-sm">Judul CTA</label>
          <input
            className={inputClass}
            value={home.cta_title ?? ""}
            onChange={(e) => updateField("cta_title", e.target.value)}
            placeholder="Siap Mewujudkan Konveksi Impian Anda?"
          />

          <label className="block mb-2 font-medium text-gray-300 text-sm">Sub Judul CTA</label>
          <input
            className={inputClass}
            value={home.cta_subtitle ?? ""}
            onChange={(e) => updateField("cta_subtitle", e.target.value)}
            placeholder="Konsultasikan kebutuhan konveksi Anda..."
          />

          <label className="block mb-2 font-medium text-gray-300 text-sm">Teks Tombol</label>
          <input
            className={inputClass + " mb-0"}
            value={home.cta_button ?? ""}
            onChange={(e) => updateField("cta_button", e.target.value)}
            placeholder="Hubungi Kami Sekarang"
          />
        </div>

        {/* ACTIONS */}
        <div className="sticky bottom-4 bg-[#0D2557] p-4 rounded-xl border border-[#1a3a6b] flex gap-3 items-center">
          <button
            className="px-6 py-3 bg-red-900/50 hover:bg-red-900 text-red-200 rounded-lg font-medium transition-colors"
            onClick={() => navigateTo("admin")}
          >
            Kembali ke Dashboard
          </button>

          {savingField && (
            <div className="px-4 py-3 bg-[#D4AF37] text-[#0A1F44] rounded-lg flex items-center gap-2 font-medium">
              <Save className="animate-spin" size={16} />
              Menyimpan {savingField}...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}