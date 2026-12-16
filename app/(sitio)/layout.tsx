import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import WhatsAppEscritorio from "@/components/WhatsAppEscritorio";

// Marco del sitio publico: navbar, footer y boton de WhatsApp en todas las paginas.
export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BotonWhatsApp />
      <WhatsAppEscritorio />
    </div>
  );
}
