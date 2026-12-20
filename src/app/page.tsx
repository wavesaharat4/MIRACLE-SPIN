import { ThemeProvider } from '@/components/ThemeContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SelkirkProductCarousel from '@/components/SelkirkProductCarousel';
import ActivitiesCarousel from '@/components/ActivitiesCarousel';
import VisitAndAboutSection from '@/components/VisitAndAboutSection';
import Footer from '@/components/Footer';
import { MIRACLE_SPIN_PRODUCTS, STORE_PADDLES } from '@/data/store';

export default function HomePage() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SelkirkProductCarousel
          id="miracle-spin"
          title="Miracle Spin Originals"
          subtitle="Official Miracle Spin gear available on Shopee Thailand"
          products={MIRACLE_SPIN_PRODUCTS}
          surface="white"
        />
        <ActivitiesCarousel />
        <SelkirkProductCarousel
          id="pro-paddles"
          title="Pro Paddles at Miracle Spin"
          subtitle="Authorized tournament paddles & bags curated by our Bangkok team"
          products={STORE_PADDLES}
          surface="subtle"
        />
        <VisitAndAboutSection />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
