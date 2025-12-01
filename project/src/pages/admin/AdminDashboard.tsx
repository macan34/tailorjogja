import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";

export default function AdminDashboard(): JSX.Element {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState<boolean>(true);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    const { data } = await supabase.auth.getSession();

    if (!data.session) {
      navigateTo("adminlogin");
      return;
    }

    setSession(data.session);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigateTo("adminlogin");
  };

  if (loading) {
    return (
      <div className="text-center text-white mt-20">
        Loading dashboard...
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
              <h1 className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2">Dashboard Admin</h1>
              <p className="text-white/60 text-sm">TailorJogja Premium Garment</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-300 px-6 py-2.5 rounded-lg transition-all duration-300 font-medium"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] rounded-2xl p-6 mb-8 shadow-xl">
          <h2 className="text-[#0A1F44] text-xl font-bold mb-2">Selamat Datang, Admin!</h2>
          <p className="text-[#0A1F44]/80 text-sm">Kelola konten website TailorJogja dengan mudah melalui menu di bawah ini</p>
        </div>

        {/* Menu Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Edit Beranda */}
          <button
            onClick={() => navigateTo("admin_home")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">🏠</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit Beranda</h3>
            <p className="text-white/60 text-sm">Kelola konten halaman utama</p>
          </button>

          {/* Edit Layanan */}
          <button
            onClick={() => navigateTo("admin_services")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">✂️</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit Layanan</h3>
            <p className="text-white/60 text-sm">Atur layanan konveksi</p>
          </button>

          {/* Edit Portfolio */}
          <button
            onClick={() => navigateTo("admin_portfolio")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">📸</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit Portfolio</h3>
            <p className="text-white/60 text-sm">Kelola galeri portfolio</p>
          </button>

          {/* Edit About */}
          <button
            onClick={() => navigateTo("admin_about")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">ℹ️</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit About</h3>
            <p className="text-white/60 text-sm">Perbarui informasi perusahaan</p>
          </button>

          {/* Edit Contact */}
          <button
            onClick={() => navigateTo("admin_contact")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">📞</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit Kontak</h3>
            <p className="text-white/60 text-sm">Kelola info kontak & maps</p>
          </button>

          {/* Edit Footer - ✅ BARU */}
          <button
            onClick={() => navigateTo("admin_footer")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">📄</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Edit Footer</h3>
            <p className="text-white/60 text-sm">Kelola informasi footer</p>
          </button>
          
          {/* Kelola Admin - ✅ BARU */}
          <button
            onClick={() => navigateTo("admin_users")}
            className="group bg-white/5 backdrop-blur-sm hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50 p-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            <div className="bg-[#D4AF37]/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#D4AF37]/30 transition-all">
              <span className="text-3xl">👥</span>
            </div>
            <h3 className="text-[#D4AF37] font-bold text-lg mb-2">Kelola Admin</h3>
            <p className="text-white/60 text-sm">Tambah & hapus akun admin</p>
          </button>

        </div>

        {/* Footer Info */}
        <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-center">
          <p className="text-white/60 text-sm">
            Gunakan menu di atas untuk mengelola konten website TailorJogja
          </p>
          <p className="text-white/40 text-xs mt-2">
            © 2024 TailorJogja Premium Garment - Admin Panel
          </p>
        </div>

      </div>
    </div>
  );
}