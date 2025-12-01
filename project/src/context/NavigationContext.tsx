import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { supabase } from "../lib/supabase";

type Page =
  | "home"
  | "services"
  | "portfolio"
  | "about"
  | "contact"
  | "adminlogin"
  | "admin"
  | "admin_home"
  | "admin_services"
  | "admin_portfolio"
  | "admin_about"
  | "admin_contact"
  | "admin_footer"
  | "admin_users";

interface NavigationContextType {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined
);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  // 🔐 Awasi perubahan sesi Supabase
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      console.log("Initial session:", data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("Auth state changed:", session);
      
      // Jika user logout, redirect ke home jika sedang di halaman admin
      // PENTING: Jangan redirect jika di halaman adminlogin
      if (!session && currentPage.startsWith("admin") && currentPage !== "adminlogin") {
        console.log("Session ended, redirecting to home");
        setCurrentPage("home");
      }
    });

    return () => subscription.unsubscribe();
  }, [currentPage]);

  const navigateTo = async (page: Page) => {
    console.log("NAVIGATE TO:", page);

    // 🔐 Proteksi halaman admin dengan Supabase Auth
    if (page.startsWith("admin") && page !== "adminlogin") {
      try {
        // 1. Cek apakah ada session aktif
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError || !session) {
          console.warn("🔒 Tidak ada sesi aktif, redirect ke adminlogin");
          setCurrentPage("adminlogin");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        // 2. Verifikasi apakah user adalah admin
        const { data: adminRole, error: roleError } = await supabase
          .from('admin_roles')
          .select('id')
          .eq('id', session.user.id)
          .single();

        if (roleError || !adminRole) {
          console.warn("🔒 User bukan admin, redirect ke adminlogin");
          
          // Sign out user yang bukan admin
          await supabase.auth.signOut();
          
          setCurrentPage("adminlogin");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }

        // ✅ User adalah admin yang valid, lanjutkan navigasi
        console.log("✅ Admin verified, navigating to:", page);
      } catch (error) {
        console.error("Error checking admin status:", error);
        setCurrentPage("adminlogin");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    // Navigasi normal
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used inside NavigationProvider");
  }
  return context;
}