import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, Shield } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { useNavigation } from "../../context/NavigationContext";

export default function AdminLogin() {
  const { navigateTo } = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const loginAdmin = async () => {
    setErrorMsg("");
    setIsLoading(true);

    // Validasi input
    if (!email || !password) {
      setErrorMsg("Email dan password harus diisi!");
      setIsLoading(false);
      return;
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Format email tidak valid!");
      setIsLoading(false);
      return;
    }

    try {
      // 1. Login dengan Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      // 2. Verifikasi apakah user adalah admin
      const { data: adminRole, error: roleError } = await supabase
        .from('admin_roles')
        .select('id, email')
        .eq('id', data.user.id)
        .single();

      if (roleError || !adminRole) {
        // Sign out jika bukan admin
        await supabase.auth.signOut();
        setErrorMsg("⛔ Anda tidak memiliki akses admin!");
        setIsLoading(false);
        return;
      }

      // ✅ Login berhasil, redirect ke dashboard
      console.log("✅ Login berhasil sebagai admin:", adminRole.email);
      navigateTo("admin");
    } catch (err: any) {
      console.error("Login error:", err);
      
      // Handle specific error messages
      if (err.message.includes("Invalid login credentials")) {
        setErrorMsg("❌ Email atau password salah!");
      } else if (err.message.includes("Email not confirmed")) {
        setErrorMsg("⚠️ Email belum diverifikasi!");
      } else {
        setErrorMsg("❌ " + (err.message || "Terjadi kesalahan saat login"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      loginAdmin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      <div className="w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-2xl mb-4 shadow-xl">
            <Shield className="text-[#0A1F44]" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
          <p className="text-slate-400">TailorJogja Garment Management</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 p-8">
          <div className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <Mail size={16} className="text-[#D4AF37]" />
                Email Admin
              </label>
              <input
                className="w-full p-3 rounded-lg bg-slate-700/50 text-white border border-slate-600 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="admin@tailorjogja.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                autoComplete="email"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                <Lock size={16} className="text-[#D4AF37]" />
                Password
              </label>
              <div className="relative">
                <input
                  className="w-full p-3 rounded-lg bg-slate-700/50 text-white border border-slate-600 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed pr-12"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm animate-shake">
                {errorMsg}
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={loginAdmin}
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] disabled:from-slate-600 disabled:to-slate-600 text-[#0A1F44] font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#0A1F44]/30 border-t-[#0A1F44] rounded-full animate-spin"></div>
                  Memverifikasi...
                </>
              ) : (
                <>
                  <Shield size={20} />
                  Login
                </>
              )}
            </button>
          </div>

          {/* Security Info */}
          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="flex items-start gap-2 text-xs text-slate-400">
              <Lock size={14} className="mt-0.5 flex-shrink-0" />
              <p>
                Login dilindungi dengan <strong className="text-[#D4AF37]">Supabase Auth</strong>.
                Password di-hash dengan algoritma bcrypt untuk keamanan maksimal.
              </p>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigateTo("home")}
            className="text-slate-400 hover:text-[#D4AF37] transition-colors text-sm"
          >
            ← Kembali ke Beranda
          </button>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}