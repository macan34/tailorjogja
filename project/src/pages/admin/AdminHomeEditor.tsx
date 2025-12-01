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
  contact_whatsapp?: string | null;      // ⬅️ TAMBAHKAN
  whatsapp_message?: string | null;      // ⬅️ TAMBAHKAN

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

  if (loading) return <div className="text-white p-6">Loading...</div>;
  if (!home) return <div className="text-white p-6">No home content found.</div>;

  return (
    <div className="p-6 text-white max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit Halaman Beranda</h1>

      {/* HERO SECTION */}
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <span>Hero Section</span>
          {savingField === "hero_title" || savingField === "hero_subtitle" ? (
            <Save className="animate-spin" size={20} />
          ) : null}
        </h2>

        <label className="block mb-1 font-medium">Judul Utama</label>
        <input
          className="w-full p-3 mb-4 rounded text-black"
          value={home.hero_title ?? ""}
          onChange={(e) => updateField("hero_title", e.target.value)}
          placeholder="Solusi Konveksi Premium untuk Setiap Kebutuhan"
        />

        <label className="block mb-1 font-medium">Sub Judul</label>
        <textarea
          className="w-full p-3 mb-4 rounded text-black h-24"
          value={home.hero_subtitle ?? ""}
          onChange={(e) => updateField("hero_subtitle", e.target.value)}
          placeholder="Menghadirkan kualitas jahitan terbaik..."
        />

        <div className="flex justify-between items-center mb-3">
          <label className="font-medium">Hero Images (Slider)</label>
          <button
            onClick={addHeroImage}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Gambar
          </button>
        </div>

        {(home.hero_images ?? []).map((img, index) => (
          <div key={index} className="mb-3 p-4 bg-[#0D2557] rounded-lg flex gap-3">
            <input
              className="flex-1 p-2 rounded text-black"
              value={img}
              onChange={(e) => updateHeroImage(index, e.target.value)}
              placeholder="URL gambar"
            />
            <button
              onClick={() => deleteHeroImage(index)}
              className="bg-red-500 px-3 py-2 rounded hover:bg-red-600"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* HIGHLIGHTS/FEATURES */}
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Fitur Unggulan</h2>
          <button
            onClick={addHighlight}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Fitur
          </button>
        </div>

        {(home.highlights ?? []).map((item, index) => (
          <div key={index} className="mb-4 p-4 bg-[#0D2557] rounded-lg">
            <div className="flex justify-between mb-2">
              <label className="font-medium">Fitur #{index + 1}</label>
              <button
                onClick={() => deleteHighlight(index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <input
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 rounded text-black"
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
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Layanan Konveksi</h2>
          <button
            onClick={addService}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Layanan
          </button>
        </div>

        {(home.services ?? []).map((item, index) => (
          <div key={index} className="mb-4 p-4 bg-[#0D2557] rounded-lg">
            <div className="flex justify-between mb-2">
              <label className="font-medium">Layanan #{index + 1}</label>
              <button
                onClick={() => deleteService(index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <input
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 rounded text-black"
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
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Portfolio Preview</h2>
          <button
            onClick={addPortfolio}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Portfolio
          </button>
        </div>

        {(home.portfolio_items ?? []).map((item, index) => (
          <div key={index} className="mb-4 p-4 bg-[#0D2557] rounded-lg">
            <div className="flex justify-between mb-2">
              <label className="font-medium">Portfolio #{index + 1}</label>
              <button
                onClick={() => deletePortfolio(index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <input
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 rounded text-black"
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
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Testimoni</h2>
          <button
            onClick={addTestimony}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Testimoni
          </button>
        </div>

        {(home.testimonies ?? []).map((item, index) => (
          <div key={index} className="mb-4 p-4 bg-[#0D2557] rounded-lg">
            <div className="flex justify-between mb-2">
              <label className="font-medium">Testimoni #{index + 1}</label>
              <button
                onClick={() => deleteTestimony(index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <input
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 mb-2 rounded text-black h-20"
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
              className="w-full p-2 rounded text-black"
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
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Alur Pemesanan</h2>
          <button
            onClick={addOrderStep}
            className="bg-[#D4AF37] text-[#0A1F44] px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#B8941F]"
          >
            <Plus size={16} /> Tambah Step
          </button>
        </div>

        {(home.order_steps ?? []).map((item, index) => (
          <div key={index} className="mb-4 p-4 bg-[#0D2557] rounded-lg">
            <div className="flex justify-between mb-2">
              <label className="font-medium">Step #{index + 1}</label>
              <button
                onClick={() => deleteOrderStep(index)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <input
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 mb-2 rounded text-black"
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
              className="w-full p-2 rounded text-black"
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

          <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">Pengaturan WhatsApp</h2>

          <label className="block mb-1 font-medium">Nomor WhatsApp</label>
          <input
          className="w-full p-3 mb-4 rounded text-black"
          value={home.contact_whatsapp ?? ""}
          onChange={(e) => updateField("contact_whatsapp", e.target.value)}
          placeholder="6281234567890"
          />

          <label className="block mb-1 font-medium">Pesan Default</label>

            <textarea
              className="w-full p-3 rounded text-black h-24"
              value={home.whatsapp_message ?? ""}
              onChange={(e) => updateField("whatsapp_message", e.target.value)}
              placeholder="Halo, saya ingin konsultasi tentang konveksi"
            />
          </div>

      {/* CTA SECTION */}
      <div className="mb-10 bg-[#0A1F44] p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4">Bagian CTA (Call To Action)</h2>

        <label className="block mb-1 font-medium">Judul CTA</label>
        <input
          className="w-full p-3 mb-4 rounded text-black"
          value={home.cta_title ?? ""}
          onChange={(e) => updateField("cta_title", e.target.value)}
          placeholder="Siap Mewujudkan Konveksi Impian Anda?"
        />

        <label className="block mb-1 font-medium">Sub Judul CTA</label>
        <input
          className="w-full p-3 mb-4 rounded text-black"
          value={home.cta_subtitle ?? ""}
          onChange={(e) => updateField("cta_subtitle", e.target.value)}
          placeholder="Konsultasikan kebutuhan konveksi Anda..."
        />

        <label className="block mb-1 font-medium">Teks Tombol</label>
        <input
          className="w-full p-3 rounded text-black"
          value={home.cta_button ?? ""}
          onChange={(e) => updateField("cta_button", e.target.value)}
          placeholder="Hubungi Kami Sekarang"
        />
      </div>

      {/* ACTIONS */}
      <div className="flex gap-3 sticky bottom-4 bg-[#0A1F44] p-4 rounded-xl">
        <button
          className="px-6 py-3 bg-red-500 rounded-lg hover:bg-red-600"
          onClick={() => navigateTo("admin")}
        >
          Kembali ke Dashboard
        </button>

        {savingField && (
          <div className="px-4 py-3 bg-yellow-500 text-black rounded-lg flex items-center gap-2">
            <Save className="animate-spin" size={16} />
            Menyimpan {savingField}...
          </div>
        )}
      </div>
    </div>
  );
}

