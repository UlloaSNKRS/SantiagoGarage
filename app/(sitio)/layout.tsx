import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Marco del sitio publico: navbar y footer en todas las paginas.
export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
