import { NavigationProvider, useNavigation } from "./context/NavigationContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// pages utama
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";

// pages admin
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminServicesEditor from "./pages/admin/AdminServicesEditor";
import AdminAbout from "./pages/admin/AdminAbout";
import AdminHomeEditor from "./pages/admin/AdminHomeEditor";
import AdminPortfolioEditor from "./pages/admin/AdminPortfolioEditor";
import AdminContactEditor from "./pages/admin/AdminContactEditor";
import FooterEditor from "./pages/admin/FooterEditor";
import AdminUserManager from "./pages/admin/AdminUserManager";

function AppContent() {
  const { currentPage } = useNavigation();

  // ✅ Cek apakah halaman saat ini adalah halaman admin
  const isAdminPage = currentPage.startsWith('admin');

  const renderPage = () => {
    switch (currentPage) {
      // USER PAGES
      case "home":
        return <Home />;
      case "services":
        return <Services />;
      case "portfolio":
        return <Portfolio />;
      case "about":
        return <About />;
      case "contact":
        return <Contact />;

      // ADMIN PAGES
      case "adminlogin":
        return <AdminLogin />;
      case "admin":
        return <AdminDashboard />;
      case "admin_home":
        return <AdminHomeEditor />;
      case "admin_services":
        return <AdminServicesEditor />;
      case "admin_portfolio":
        return <AdminPortfolioEditor />;
      case "admin_about":
        return <AdminAbout />;
      case "admin_contact":
        return <AdminContactEditor />;
      case "admin_footer":
        return <FooterEditor />;
      case "admin_users":
        return <AdminUserManager />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-20">{renderPage()}</main>
      
      {/* ✅ Footer dan WhatsApp button hanya muncul di halaman publik (non-admin) */}
      {!isAdminPage && (
        <>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}