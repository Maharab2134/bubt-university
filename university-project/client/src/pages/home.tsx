import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import StatisticsSection from '@/components/StatisticsSection';
import AboutSection from '@/components/AboutSection';
import CoursesSection from '@/components/CoursesSection';
import NewsSection from '@/components/NewsSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { useAOS } from '@/hooks/use-aos';

export default function Home() {
  useAOS();

  useEffect(() => {
    // Add loaded class to body for animations
    document.body.classList.add('loaded');
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatisticsSection />
      <AboutSection />
      <CoursesSection />
      <NewsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
