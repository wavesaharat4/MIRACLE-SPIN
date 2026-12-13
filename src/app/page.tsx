import { ThemeProvider } from '@/components/ThemeContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CatalogSection from '@/components/CatalogSection';
import VisitAndAboutSection from '@/components/VisitAndAboutSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CatalogSection />
        <VisitAndAboutSection />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
