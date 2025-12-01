import { Menu, X, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { supabase } from '../lib/supabase';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>('');
  const { currentPage, navigateTo } = useNavigation();

  const navItems = [
    { label: 'Beranda', page: 'home' as const },
    { label: 'Layanan', page: 'services' as const },
    { label: 'Portofolio', page: 'portfolio' as const },
    { label: 'Tentang Kami', page: 'about' as const },
    { label: 'Kontak', page: 'contact' as const },
  ];

  // Cek status admin saat component mount dan saat auth state berubah
  useEffect(() => {
    checkAdminStatus();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        checkAdminStatus();
      } else {
        setIsAdmin(false);
        setAdminEmail('');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        // Cek apakah user adalah admin
        const { data: adminRole } = await supabase
          .from('admin_roles')
          .select('email')
          .eq('id', session.user.id)
          .single();

        if (adminRole) {
          setIsAdmin(true);
          setAdminEmail(adminRole.email);
        } else {
          setIsAdmin(false);
          setAdminEmail('');
        }
      } else {
        setIsAdmin(false);
        setAdminEmail('');
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdmin(false);
      setAdminEmail('');
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setIsAdmin(false);
      setAdminEmail('');
      navigateTo('home');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="bg-[#0A1F44] text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-lg flex items-center justify-center font-bold text-[#0A1F44]">
              TJ
            </div>
            <div>
              <div className="font-bold text-xl tracking-tight">TailorJogja</div>
              <div className="text-xs text-[#D4AF37]">Premium Garment</div>
            </div>
          </button>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`transition-colors hover:text-[#D4AF37] ${
                  currentPage === item.page ? 'text-[#D4AF37] font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Conditional Rendering: Admin Logged In atau Login Button */}
            {isAdmin ? (
              <>
                {/* Admin Info */}
                <button
                  onClick={() => navigateTo('admin')}
                  className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/20 transition-colors"
                >
                  <User size={18} />
                  <span className="font-semibold">Dashboard</span>
                </button>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                  title={`Logout: ${adminEmail}`}
                >
                  <LogOut size={18} />
                  <span className="font-semibold">Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => navigateTo('adminlogin')}
                className="border border-[#D4AF37] text-[#D4AF37] px-4 py-2 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-colors"
              >
                Login Admin
              </button>
            )}

            <button
              onClick={() => navigateTo('contact')}
              className="bg-[#D4AF37] text-[#0A1F44] px-6 py-2 rounded-lg font-semibold hover:bg-[#B8941F] transition-colors"
            >
              Pesan Sekarang
            </button>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0D2557] border-t border-[#D4AF37]/20">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  navigateTo(item.page);
                  setIsMenuOpen(false);
                }}
                className={`text-left py-2 transition-colors hover:text-[#D4AF37] ${
                  currentPage === item.page ? 'text-[#D4AF37] font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Mobile Admin Section */}
            {isAdmin ? (
              <>
                {/* Admin Info Card */}
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37] rounded-lg p-3">
                  <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
                    <User size={16} />
                    <span className="text-sm font-semibold">Admin</span>
                  </div>
                  <p className="text-xs text-gray-300">{adminEmail}</p>
                </div>

                {/* Dashboard Button */}
                <button
                  onClick={() => {
                    navigateTo('admin');
                    setIsMenuOpen(false);
                  }}
                  className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-colors text-center"
                >
                  Dashboard Admin
                </button>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 border border-red-500 text-red-400 px-6 py-2 rounded-lg font-semibold hover:bg-red-500/20 transition-colors"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigateTo('adminlogin');
                  setIsMenuOpen(false);
                }}
                className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 rounded-lg font-semibold hover:bg-[#D4AF37] hover:text-[#0A1F44] transition-colors text-center"
              >
                Login Admin
              </button>
            )}

            <button
              onClick={() => {
                navigateTo('contact');
                setIsMenuOpen(false);
              }}
              className="bg-[#D4AF37] text-[#0A1F44] px-6 py-2 rounded-lg font-semibold hover:bg-[#B8941F] transition-colors text-center"
            >
              Pesan Sekarang
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}