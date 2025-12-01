import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";
import { Plus, Trash2, Edit2, X } from "lucide-react";

export default function AdminPortfolioEditor() {
  const { navigateTo } = useNavigation();
  
  const [categories, setCategories] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [editingItem, setEditingItem] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Modal untuk manage kategori
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState({ id: "", label: "" });
  const [editingCategory, setEditingCategory] = useState<number | null>(null);

  const [form, setForm] = useState({
    title: "",
    category: "",
    image: "",
    description: "",
    client: "",
  });

  // LOAD DATA
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    
    // Load categories
    const { data: catData } = await supabase
      .from("portfolio_categories")
      .select("*")
      .order("id", { ascending: true });
    
    if (catData) {
      setCategories(catData);
      if (catData.length > 0 && !form.category) {
        setForm(prev => ({ ...prev, category: catData[0].id }));
      }
    }

    // Load portfolio
    const { data: portfolioData } = await supabase
      .from("portfolio")
      .select("*")
      .order("id", { ascending: false });

    if (portfolioData) setItems(portfolioData);
    
    setLoading(false);
  };

  // CATEGORY CRUD
  const handleAddCategory = async () => {
    if (!newCategory.id || !newCategory.label) {
      alert("ID dan Label kategori wajib diisi!");
      return;
    }

    // Cek duplikat ID
    if (categories.find(c => c.id === newCategory.id) && !editingCategory) {
      alert("ID kategori sudah ada! Gunakan ID yang berbeda.");
      return;
    }

    if (editingCategory) {
      // Update category
      await supabase
        .from("portfolio_categories")
        .update({ label: newCategory.label })
        .eq("id", editingCategory);
    } else {
      // Insert new category
      await supabase
        .from("portfolio_categories")
        .insert([newCategory]);
    }

    setNewCategory({ id: "", label: "" });
    setEditingCategory(null);
    loadData();
  };

  const handleEditCategory = (cat: any) => {
    setEditingCategory(cat.db_id || cat.id);
    setNewCategory({ id: cat.id, label: cat.label });
  };

  const handleDeleteCategory = async (catId: string, dbId: number) => {
    // Cek apakah kategori sedang digunakan
    const usedCount = items.filter(item => item.category === catId).length;
    
    if (usedCount > 0) {
      alert(`Kategori ini digunakan oleh ${usedCount} portfolio. Hapus portfolio tersebut terlebih dahulu atau ubah kategorinya.`);
      return;
    }

    if (!confirm(`Yakin ingin menghapus kategori "${categories.find(c => c.id === catId)?.label}"?`)) return;

    await supabase
      .from("portfolio_categories")
      .delete()
      .eq("id", dbId);

    loadData();
  };

  // PORTFOLIO CRUD
  const handleSubmit = async () => {
    if (!form.title || !form.image) {
      alert("Judul dan URL Gambar wajib diisi!");
      return;
    }

    setSaving(true);

    if (editingItem) {
      await supabase
        .from("portfolio")
        .update(form)
        .eq("id", editingItem);

      setEditingItem(null);
    } else {
      await supabase.from("portfolio").insert([form]);
    }

    setForm({
      title: "",
      category: categories[0]?.id || "",
      image: "",
      description: "",
      client: "",
    });

    setSaving(false);
    loadData();
  };

  const handleEdit = (item: any) => {
    setEditingItem(item.id);
    setForm({
      title: item.title,
      category: item.category,
      image: item.image,
      description: item.description,
      client: item.client,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus portfolio ini?")) return;
    
    await supabase.from("portfolio").delete().eq("id", id);
    loadData();
  };

  const handleCancel = () => {
    setEditingItem(null);
    setForm({
      title: "",
      category: categories[0]?.id || "",
      image: "",
      description: "",
      client: "",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-white text-lg">Memuat portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1F44] via-[#0d2850] to-[#0A1F44] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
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
          <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">Edit Portfolio</h1>
          <p className="text-white/60 text-sm">Kelola galeri portfolio hasil karya TailorJogja</p>
        </div>

        {/* Manage Categories Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#D4AF37] mb-1">🏷️ Kelola Kategori</h2>
              <p className="text-white/60 text-sm">Total {categories.length} kategori</p>
            </div>
            <button
              onClick={() => setShowCategoryModal(!showCategoryModal)}
              className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-4 py-2 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 text-sm"
            >
              {showCategoryModal ? <X size={16} /> : <Plus size={16} />}
              {showCategoryModal ? "Tutup" : "Tambah Kategori"}
            </button>
          </div>

          {/* Add/Edit Category Form */}
          {showCategoryModal && (
            <div className="bg-white/10 border border-white/20 rounded-xl p-5 mb-6">
              <h3 className="text-lg font-bold text-white mb-4">
                {editingCategory ? "✏️ Edit Kategori" : "➕ Tambah Kategori Baru"}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    ID Kategori (lowercase, tanpa spasi)
                  </label>
                  <input
                    type="text"
                    placeholder="contoh: kemeja, batik"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    value={newCategory.id}
                    onChange={(e) => setNewCategory({ ...newCategory, id: e.target.value.toLowerCase().replace(/\s/g, '') })}
                    disabled={!!editingCategory}
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Label Kategori (tampilan)
                  </label>
                  <input
                    type="text"
                    placeholder="contoh: Kemeja & Batik"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    value={newCategory.label}
                    onChange={(e) => setNewCategory({ ...newCategory, label: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddCategory}
                  className="flex-1 bg-[#D4AF37] hover:bg-[#B8941F] text-[#0A1F44] px-6 py-2.5 rounded-lg font-bold transition-all duration-300"
                >
                  {editingCategory ? "💾 Simpan Perubahan" : "➕ Tambahkan"}
                </button>
                
                {editingCategory && (
                  <button
                    onClick={() => {
                      setEditingCategory(null);
                      setNewCategory({ id: "", label: "" });
                    }}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-300"
                  >
                    Batal
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Categories List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center justify-between hover:border-[#D4AF37]/30 transition-all"
              >
                <div>
                  <div className="font-bold text-white">{cat.label}</div>
                  <div className="text-xs text-white/50">ID: {cat.id}</div>
                  <div className="text-xs text-white/40 mt-1">
                    {items.filter(item => item.category === cat.id).length} portfolio
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditCategory(cat)}
                    className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[#D4AF37] p-2 rounded-lg transition-all"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(cat.id, cat.id)}
                    className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 p-2 rounded-lg transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <div className="text-center py-8 text-white/40">
              Belum ada kategori. Klik "Tambah Kategori" untuk menambahkan.
            </div>
          )}
        </div>

        {/* PORTFOLIO FORM */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#D4AF37]">
              {editingItem ? "✏️ Edit Portfolio" : "➕ Tambah Portfolio Baru"}
            </h2>
            {editingItem && (
              <button
                onClick={handleCancel}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 text-sm"
              >
                Batal
              </button>
            )}
          </div>

          {categories.length === 0 ? (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">⚠️</div>
              <p className="text-yellow-300 font-medium mb-2">Belum Ada Kategori!</p>
              <p className="text-yellow-200/80 text-sm">
                Silakan tambahkan kategori terlebih dahulu sebelum membuat portfolio.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                {/* Judul */}
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Judul Portfolio
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Jas Formal PT XYZ"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                  />
                </div>

                {/* Kategori */}
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Kategori
                  </label>
                  <select
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-[#0A1F44]">
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* URL Gambar */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  URL Gambar
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>

              {/* Preview Gambar */}
              {form.image && (
                <div className="rounded-xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-lg">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/400x300?text=Invalid+URL";
                    }}
                  />
                </div>
              )}

              {/* Deskripsi */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Deskripsi
                </label>
                <textarea
                  placeholder="Jelaskan detail proyek ini..."
                  rows={4}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all resize-none"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              {/* Nama Klien */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Nama Klien
                </label>
                <input
                  type="text"
                  placeholder="Contoh: PT ABC Indonesia"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/50 transition-all"
                  value={form.client}
                  onChange={(e) => setForm({ ...form, client: e.target.value })}
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-[#0A1F44] px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[#0A1F44]"></div>
                    Menyimpan...
                  </>
                ) : (
                  <>
                    {editingItem ? "💾 Simpan Perubahan" : "➕ Tambahkan Portfolio"}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* PORTFOLIO LIST */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#D4AF37] mb-2">📂 Daftar Portfolio</h2>
          <p className="text-white/60 text-sm">Total {items.length} portfolio</p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-12 border border-white/10 text-center">
            <div className="text-6xl mb-4">📸</div>
            <p className="text-white/60 text-lg">Belum ada portfolio</p>
            <p className="text-white/40 text-sm mt-2">Tambahkan portfolio pertama Anda menggunakan form di atas</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 shadow-xl hover:border-[#D4AF37]/30 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={item.title}
                  />
                  <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#0A1F44] px-3 py-1 rounded-full text-xs font-bold">
                    {categories.find((c) => c.id === item.category)?.label || item.category}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-2">{item.description}</p>
                  
                  {item.client && (
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-4">
                      <span>👤</span>
                      <span>{item.client}</span>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[#D4AF37] px-4 py-2.5 rounded-lg transition-all duration-300 font-medium text-sm"
                    >
                      ✏️ Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 px-4 py-2.5 rounded-lg transition-all duration-300 font-medium text-sm"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}